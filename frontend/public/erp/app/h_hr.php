<?php
declare(strict_types=1);
defined('ERP') or exit;

const ATT = ['present', 'absent', 'late', 'half', 'leave', 'holiday'];
rd('attendance.list', function () {
    need('attendance'); $date = d('date') ?? today();
    return ['date' => $date, 'rows' => rows("SELECT e.id employee_id, e.name, e.designation, a.status, a.check_in, a.check_out, a.note FROM employees e
        LEFT JOIN attendance a ON a.employee_id=e.id AND a.att_date=? WHERE e.status IN ('active','on_leave') ORDER BY e.name", [$date])];
});
wr('attendance.save', function () {
    need('attendance'); $date = d('date', true); if ($date > today()) fail('Attendance cannot be marked for a future date.');
    $rws = in('rows'); if (!is_array($rws)) fail('Nothing to save.'); $c = 0;
    $t = fn($v) => preg_match('/^\d{2}:\d{2}(:\d{2})?$/', (string)$v) ? $v : null;
    foreach ($rws as $r) {
        $emp = (int)($r['employee_id'] ?? 0); $st = (string)($r['status'] ?? '');
        if (!$emp) continue;
        if ($st === '') { q("DELETE FROM attendance WHERE employee_id=? AND att_date=?", [$emp, $date]); continue; }
        if (!in_array($st, ATT, true)) fail('Invalid attendance status.');
        q("INSERT INTO attendance (employee_id,att_date,status,check_in,check_out,note) VALUES (?,?,?,?,?,?) ON DUPLICATE KEY UPDATE status=VALUES(status),check_in=VALUES(check_in),check_out=VALUES(check_out),note=VALUES(note)",
            [$emp, $date, $st, $t($r['check_in'] ?? ''), $t($r['check_out'] ?? ''), mb_substr(trim((string)($r['note'] ?? '')), 0, 160) ?: null]);
        $c++;
    }
    audit('update', 'attendance', $date, null, ['marked' => $c]);
    return ['saved' => $c];
});
rd('attendance.month', function () {
    need('attendance'); [$from, $to] = month_bounds(period());
    return rows("SELECT e.id, e.name, SUM(a.status='present') present, SUM(a.status='late') late, SUM(a.status='half') half, SUM(a.status='absent') absent, SUM(a.status='leave') on_leave, SUM(a.status='holiday') holiday
        FROM employees e LEFT JOIN attendance a ON a.employee_id=e.id AND a.att_date BETWEEN ? AND ? WHERE e.status IN ('active','on_leave') GROUP BY e.id ORDER BY e.name", [$from, $to]);
});
rd('leaves.list', function () {
    need('attendance', 'self');
    if (can('attendance')) return rows("SELECT l.*, e.name employee FROM leaves l JOIN employees e ON e.id=l.employee_id ORDER BY l.status='pending' DESC, l.from_date DESC LIMIT 500");
    return rows("SELECT l.*, e.name employee FROM leaves l JOIN employees e ON e.id=l.employee_id WHERE l.employee_id=? ORDER BY l.from_date DESC", [(int)user()['employee_id']]);
});
wr('leaves.save', function () {
    need('attendance', 'self'); $emp = can('attendance') ? i('employee_id', true) : (int)user()['employee_id'];
    if (!$emp || !val("SELECT id FROM employees WHERE id=?", [$emp])) fail('Your login is not linked to an employee profile. Ask HR to link it.');
    $from = d('from_date', true); $to = d('to_date') ?? $from; if ($to < $from) fail('The end date is before the start date.');
    if ((strtotime($to) - strtotime($from)) / 86400 > 90) fail('A leave request can cover at most 90 days.');
    $id = insert('leaves', ['employee_id' => $emp, 'from_date' => $from, 'to_date' => $to, 'type' => opt('type', ['casual', 'sick', 'annual', 'unpaid', 'other'], 'casual'), 'reason' => sn('reason')]);
    audit('create', 'leave', $id, null, ['employee_id' => $emp, 'from' => $from, 'to' => $to]);
    return ['id' => $id];
});
wr('leaves.decide', function () {
    need('attendance'); $l = row("SELECT * FROM leaves WHERE id=? FOR UPDATE", [i('id', true)]); if (!$l || $l['status'] !== 'pending') fail('This request was already decided.');
    $st = opt('status', ['approved', 'rejected']);
    update('leaves', ['status' => $st, 'decided_by' => user()['id']], (int)$l['id']);
    if ($st === 'approved') for ($dt = $l['from_date']; $dt <= $l['to_date']; $dt = date('Y-m-d', strtotime("$dt +1 day")))
        if ((int)date('w', strtotime($dt)) !== 0) q("INSERT INTO attendance (employee_id,att_date,status,note) VALUES (?,?, 'leave', ?) ON DUPLICATE KEY UPDATE status='leave'", [$l['employee_id'], $dt, ucfirst($l['type']) . ' leave']);
    audit($st === 'approved' ? 'approve' : 'reject', 'leave', $l['id']);
    return ['status' => $st];
});
rd('self.get', function () {
    need('self'); $emp = (int)user()['employee_id'];
    if (!$emp) return ['employee' => null];
    [$from, $to] = month_bounds(date('Y-m'));
    return ['employee' => row("SELECT id,emp_code,name,designation,department,join_date,phone,email,status,salary,shift FROM employees WHERE id=?", [$emp]),
        'payslips' => rows("SELECT s.id,s.net,s.paid,s.basic,s.bonus,s.overtime,s.deduction,s.tax,s.advance_recovery,r.period FROM payslips s JOIN payroll_runs r ON r.id=s.run_id WHERE s.employee_id=? AND r.status='finalized' ORDER BY r.period DESC", [$emp]),
        'attendance' => rows("SELECT att_date,status,check_in,check_out FROM attendance WHERE employee_id=? AND att_date BETWEEN ? AND ? ORDER BY att_date", [$emp, $from, $to]),
        'leaves' => rows("SELECT * FROM leaves WHERE employee_id=? ORDER BY from_date DESC LIMIT 30", [$emp]),
        'advance_due' => advance_due($emp)];
});
