<?php
declare(strict_types=1);
defined('ERP') or exit;

const INV_LIVE = "('issued','partial','paid')";
const EXP_LIVE = "('approved','partial','paid')";

/* ---------- clients ---------- */
rd('clients.list', function () {
    need('clients');
    return rows("SELECT c.*,
        (SELECT COUNT(*) FROM projects p WHERE p.client_id=c.id) projects,
        COALESCE((SELECT SUM(i.total*i.fx_rate) FROM invoices i WHERE i.client_id=c.id AND i.status IN " . INV_LIVE . "),0) invoiced_pkr,
        COALESCE((SELECT SUM(i.paid*i.fx_rate) FROM invoices i WHERE i.client_id=c.id AND i.status IN " . INV_LIVE . "),0) received_pkr
        FROM clients c ORDER BY c.active DESC, c.name");
});
wr('clients.save', function () {
    need('clients');
    $d = ['name' => s('name', 120, true), 'company' => sn('company', 160), 'country' => sn('country', 80), 'email' => email_in('email'), 'phone' => sn('phone', 40),
        'currency' => cur(), 'service' => sn('service', 160), 'monthly_recurring' => n('monthly_recurring'),
        'frequency' => opt('frequency', ['one_time', 'monthly', 'quarterly', 'yearly', 'milestone'], 'one_time'), 'notes' => sn('notes', 2000), 'active' => in('active', 1) ? 1 : 0];
    return ['id' => save_row('clients', $d, 'client')];
});
rd('clients.get', function () {
    need('clients'); $id = i('id', true);
    $c = row("SELECT * FROM clients WHERE id=?", [$id]); if (!$c) fail('Client not found.', 404);
    return ['client' => $c,
        'projects' => rows("SELECT p.*, COALESCE((SELECT SUM(total) FROM invoices i WHERE i.project_id=p.id AND i.status IN " . INV_LIVE . "),0) invoiced,
            COALESCE((SELECT SUM(paid) FROM invoices i WHERE i.project_id=p.id AND i.status IN " . INV_LIVE . "),0) received FROM projects p WHERE p.client_id=? ORDER BY p.id DESC", [$id]),
        'invoices' => rows("SELECT i.*, p.name project, p.status project_status FROM invoices i LEFT JOIN projects p ON p.id=i.project_id WHERE i.client_id=? ORDER BY i.issue_date DESC, i.id DESC", [$id]),
        'payments' => rows("SELECT pm.*, i.number, i.currency, a.name account FROM payments pm JOIN invoices i ON i.id=pm.invoice_id JOIN gl_accounts a ON a.id=pm.account_id WHERE pm.client_id=? ORDER BY pm.pay_date DESC, pm.id DESC", [$id])];
});

/* ---------- vendors ---------- */
rd('vendors.list', function () { need('vendors'); return rows("SELECT * FROM vendors ORDER BY active DESC, name"); });
wr('vendors.save', function () {
    need('vendors');
    return ['id' => save_row('vendors', ['name' => s('name', 160, true), 'contact' => sn('contact', 190), 'notes' => sn('notes', 1000), 'active' => in('active', 1) ? 1 : 0], 'vendor')];
});

/* ---------- employees ---------- */
rd('employees.list', function () {
    need('employees.view');
    return rows("SELECT e.*, COALESCE((SELECT SUM(amount-recovered) FROM salary_advances a WHERE a.employee_id=e.id AND a.is_void=0),0) advance_due
        FROM employees e ORDER BY e.status='active' DESC, e.name");
});
wr('employees.save', function () {
    need('employees'); $id = i('id');
    $d = ['emp_code' => sn('emp_code', 20), 'name' => s('name', 120, true), 'designation' => sn('designation', 120), 'department' => sn('department', 80),
        'join_date' => d('join_date'), 'end_date' => d('end_date'), 'phone' => sn('phone', 40), 'email' => email_in('email'), 'cnic' => sn('cnic', 20), 'address' => sn('address', 255),
        'status' => opt('status', ['active', 'on_leave', 'resigned', 'terminated'], 'active'), 'salary' => n('salary'), 'shift' => sn('shift', 80),
        'payment_details' => sn('payment_details', 255), 'notes' => sn('notes', 2000)];
    $old = $id ? (float)val("SELECT salary FROM employees WHERE id=?", [$id]) : 0.0;
    $id = save_row('employees', $d, 'employee');
    if (abs($old - $d['salary']) > 0.004)
        insert('salary_history', ['employee_id' => $id, 'effective_date' => d('effective_date') ?? today(), 'old_salary' => $old, 'new_salary' => $d['salary'], 'changed_by' => user()['id']]);
    return ['id' => $id];
});
rd('employees.get', function () {
    $id = i('id', true); $u = user();
    if (!$u) fail('Please sign in.', 401);
    if (!can('employees.view') && (int)$u['employee_id'] !== $id) fail('You do not have permission to do this.', 403);
    $e = row("SELECT * FROM employees WHERE id=?", [$id]); if (!$e) fail('Employee not found.', 404);
    return ['employee' => $e,
        'history' => rows("SELECT * FROM salary_history WHERE employee_id=? ORDER BY effective_date DESC, id DESC", [$id]),
        'advances' => rows("SELECT a.*, g.name account FROM salary_advances a JOIN gl_accounts g ON g.id=a.account_id WHERE a.employee_id=? ORDER BY a.adv_date DESC", [$id]),
        'payslips' => rows("SELECT s.*, r.period, r.status run_status FROM payslips s JOIN payroll_runs r ON r.id=s.run_id WHERE s.employee_id=? AND r.status='finalized' ORDER BY r.period DESC", [$id]),
        'leaves' => rows("SELECT * FROM leaves WHERE employee_id=? ORDER BY from_date DESC LIMIT 50", [$id])];
});

/* ---------- projects ---------- */
function project_sql(): string {
    return "SELECT p.*, c.name client, u.name manager,
        COALESCE((SELECT SUM(total) FROM invoices i WHERE i.project_id=p.id AND i.status IN " . INV_LIVE . "),0) invoiced,
        COALESCE((SELECT SUM(paid) FROM invoices i WHERE i.project_id=p.id AND i.status IN " . INV_LIVE . "),0) received,
        COALESCE((SELECT SUM(total*fx_rate) FROM invoices i WHERE i.project_id=p.id AND i.status IN " . INV_LIVE . "),0) revenue_pkr,
        COALESCE((SELECT SUM(amount_pkr) FROM expenses x WHERE x.project_id=p.id AND x.status IN " . EXP_LIVE . "),0) expenses_pkr,
        COALESCE((SELECT SUM(amount) FROM project_labour l WHERE l.project_id=p.id),0) labour_pkr
        FROM projects p LEFT JOIN clients c ON c.id=p.client_id LEFT JOIN users u ON u.id=p.manager_user_id";
}
function project_shape(array $p, bool $full): array {
    $cost = (float)$p['expenses_pkr'] + (float)$p['labour_pkr'];
    $p['cost_pkr'] = r2($cost); $p['profit_pkr'] = r2((float)$p['revenue_pkr'] - $cost);
    $p['margin'] = (float)$p['revenue_pkr'] > 0 ? round($p['profit_pkr'] / (float)$p['revenue_pkr'] * 100, 1) : null;
    if (!$full) unset($p['labour_pkr']);
    return $p;
}
function project_access(int $id): array {
    if (!user()) fail('Please sign in.', 401);
    $p = row(project_sql() . " WHERE p.id=?", [$id]); if (!$p) fail('Project not found.', 404);
    if (!can('projects') && !(can('projects.own') && (int)$p['manager_user_id'] === (int)user()['id'])) fail('You do not have permission to do this.', 403);
    return $p;
}
rd('projects.list', function () {
    need('projects', 'projects.own'); $full = can('projects');
    $rs = $full ? rows(project_sql() . " ORDER BY p.id DESC") : rows(project_sql() . " WHERE p.manager_user_id=? ORDER BY p.id DESC", [user()['id']]);
    return array_map(fn($p) => project_shape($p, $full), $rs);
});
wr('projects.status', function () {
    $id = i('id', true); if (!can('invoices')) project_access($id);
    $p = row("SELECT * FROM projects WHERE id=?", [$id]); if (!$p) fail('Project not found.', 404);
    $st = opt('status', ['active', 'on_hold', 'cancelled']);
    update('projects', ['status' => $st], $id);
    audit('status', 'projects', $id, ['status' => $p['status']], ['status' => $st]);
    return ['status' => $st];
});
wr('projects.save', function () {
    need('projects');
    $billing = opt('billing', ['fixed', 'monthly'], 'fixed');
    $from = in('bill_from') ? (preg_match('/^\d{4}-\d{2}$/', (string)in('bill_from')) ? in('bill_from') . '-01' : d('bill_from')) : null; $to = in('bill_to') ? period('bill_to') . '-01' : null;
    if ($billing === 'monthly') {
        if (!$from) fail('Choose the date the monthly billing starts.');
        if (n('monthly_amount') <= 0) fail('Enter the monthly amount.');
        if ($to && substr($to, 0, 7) < substr($from, 0, 7)) fail('The last billing month is before the first.');
        if (!i('client_id')) fail('Choose a client for monthly billing.');
        if (opt('status', ['lead', 'active', 'on_hold', 'done', 'cancelled'], 'active') === 'done' && !$to) fail('For a finished monthly project, set the last month to bill.');
    }
    $d = ['client_id' => i('client_id'), 'name' => s('name', 160, true), 'service' => sn('service', 120),
        'status' => opt('status', ['lead', 'active', 'on_hold', 'done', 'cancelled'], 'active'), 'currency' => cur(), 'agreed_amount' => n('agreed_amount'),
        'start_date' => d('start_date'), 'end_date' => d('end_date'), 'manager_user_id' => i('manager_user_id'), 'lead_by' => sn('lead_by', 120),
        'billing' => $billing, 'monthly_amount' => $billing === 'monthly' ? n('monthly_amount') : 0, 'bill_from' => $billing === 'monthly' ? $from : null,
        'bill_to' => $billing === 'monthly' ? $to : null, 'bill_timing' => opt('bill_timing', ['advance', 'arrears'], 'advance'), 'pay_due' => $billing === 'fixed' ? d('pay_due') : null, 'notes' => sn('notes', 2000)];
    $was = i('id') ? row("SELECT billing, agreed_amount FROM projects WHERE id=?", [i('id')]) : null; $inv = null;
    if ($was && $was['billing'] === 'fixed' && $billing === 'fixed' && $d['agreed_amount'] > 0) {
        // The agreed price changed: keep the project's single full-amount invoice in step with it.
        $live = rows("SELECT id, number, total, paid, notes FROM invoices WHERE project_id=? AND status IN ('issued','partial','paid')", [i('id')]);
        $changed = abs((float)$was['agreed_amount'] - $d['agreed_amount']) > 0.004; $one = count($live) === 1 ? $live[0] : null;
        $full = $one && (abs((float)$one['total'] - (float)$was['agreed_amount']) < 0.01 || $one['notes'] === 'Imported from previous records') && (int)val("SELECT COUNT(*) FROM invoice_items WHERE invoice_id=?", [$one['id']]) === 1;
        if ($full && abs((float)$one['total'] - $d['agreed_amount']) > 0.004) {
            invoice_retotal((int)$one['id'], $d['agreed_amount']); $inv = "Invoice {$one['number']} was changed to the new amount.";
        } elseif ($changed && $live && !$full) $inv = 'The invoices of this project were not changed, because the agreed amount was not billed as one single invoice. Check them under Invoices.';
    }
    $id = save_row('projects', $d, 'project');
    if (is_array(in('members'))) {
        q("DELETE FROM project_members WHERE project_id=?", [$id]);
        foreach (array_unique(array_map('intval', in('members'))) as $e) if ($e > 0) q("INSERT IGNORE INTO project_members (project_id,employee_id) VALUES (?,?)", [$id, $e]);
    }
    if ($billing === 'fixed' && $d['client_id'] && can('invoices')) {
        // No separate invoicing step: an active fixed-price project is owed its agreed amount straight away.
        $live = rows("SELECT id, issue_date FROM invoices WHERE project_id=? AND status IN ('issued','partial','paid')", [$id]);
        if (!$live) { if (project_due_ensure($id)) $inv = 'The agreed amount was added to Payments Due.';
        } elseif (count($live) === 1 && $d['pay_due']) q("UPDATE invoices SET due_date=? WHERE id=? AND status IN ('issued','partial')", [max($d['pay_due'], $live[0]['issue_date']), $live[0]['id']]);
    }
    $sync = $billing === 'monthly' ? retainers_sync($id) : null;
    return ['id' => $id, 'sync' => $sync, 'invoice_note' => $inv];
});
rd('projects.get', function () {
    $id = i('id', true); $p = project_access($id); $full = can('projects');
    $o = ['project' => project_shape($p, $full),
        'members' => rows("SELECT e.id,e.name,e.designation FROM project_members m JOIN employees e ON e.id=m.employee_id WHERE m.project_id=? ORDER BY e.name", [$id]),
        'expenses' => rows("SELECT x.id,x.title,x.expense_date,x.amount_pkr,x.status,g.name category FROM expenses x JOIN gl_accounts g ON g.id=x.category_id WHERE x.project_id=? AND x.status<>'void' ORDER BY x.expense_date DESC", [$id])];
    if ($full) {
        $o['invoices'] = rows("SELECT * FROM invoices WHERE project_id=? ORDER BY issue_date DESC, id DESC", [$id]);
        $o['labour'] = rows("SELECT l.*, e.name employee FROM project_labour l LEFT JOIN employees e ON e.id=l.employee_id WHERE l.project_id=? ORDER BY l.work_date DESC", [$id]);
    }
    return $o;
});
wr('projects.labour_add', function () {
    need('projects'); $pid = i('project_id', true); project_access($pid);
    $emp = i('employee_id'); $amt = n('amount');
    if ($amt <= 0 && $emp && n('percent') > 0) $amt = r2((float)val("SELECT salary FROM employees WHERE id=?", [$emp]) * min(100, n('percent')) / 100);
    if ($amt <= 0) fail('Enter the labour cost, or choose an employee and the share of their monthly salary.');
    $id = insert('project_labour', ['project_id' => $pid, 'employee_id' => $emp, 'work_date' => d('work_date') ?? today(), 'amount' => $amt, 'note' => sn('note'), 'created_by' => user()['id']]);
    audit('create', 'project_labour', $id, null, ['project_id' => $pid, 'amount' => $amt]);
    return ['id' => $id];
});
wr('projects.labour_del', function () {
    need('projects'); $id = i('id', true); $b = row("SELECT * FROM project_labour WHERE id=?", [$id]); if (!$b) fail('Not found.', 404);
    q("DELETE FROM project_labour WHERE id=?", [$id]); audit('delete', 'project_labour', $id, $b);
    return ['deleted' => true];
});

/* ---------- company accounts and cash ---------- */
rd('accounts.list', function () {
    need('accounts');
    return ['accounts' => cash_accounts(false),
        'transfers' => rows("SELECT t.*, f.name from_name, f.currency from_cur, g.name to_name, g.currency to_cur FROM transfers t JOIN gl_accounts f ON f.id=t.from_account JOIN gl_accounts g ON g.id=t.to_account ORDER BY t.t_date DESC, t.id DESC LIMIT 100")];
});
wr('accounts.save', function () {
    need('accounts'); $id = i('id');
    $d = ['name' => s('name', 120, true), 'kind' => opt('kind', ['bank', 'cash', 'wise', 'payoneer', 'wallet', 'other'], 'bank'), 'notes' => sn('notes'), 'active' => in('active', 1) ? 1 : 0];
    if ($id) {
        $a = cash_acc_any($id);
        if (!$d['active'] && abs((float)val("SELECT COALESCE(SUM(native),0) FROM journal_lines WHERE account_id=?", [$id])) > 0.004) fail('Move the balance out before closing this account.');
        update('gl_accounts', $d, $id); audit('update', 'account', $id, array_intersect_key($a, $d), $d);
    } else {
        $next = (int)val("SELECT COALESCE(MAX(CAST(code AS UNSIGNED)),1000)+1 FROM gl_accounts WHERE subtype='cash'");
        if ($next >= 1100) fail('Too many accounts.');
        $d += ['code' => (string)$next, 'type' => 'asset', 'subtype' => 'cash', 'currency' => cur()];
        $id = insert('gl_accounts', $d); audit('create', 'account', $id, null, $d);
        if (n('opening') > 0) opening_post($id, n('opening'), d('opening_date') ?? today());
    }
    return ['id' => $id];
});
function cash_acc_any(int $id): array { $a = gl($id); if ($a['subtype'] !== 'cash') fail('Not a company account.'); return $a; }
function opening_post(int $accId, float $native, string $date): void {
    $a = cash_acc_any($accId); $rate = rate_in($a['currency'], $date); $pkr = r2($native * $rate);
    $eid = post_entry($date, "Opening balance: {$a['name']}", 'opening', $accId, [cash_line($a, $pkr, $native), ['acc' => acc_by_code('3100'), 'cr' => $pkr]]);
    audit('create', 'opening_balance', $eid, null, ['account' => $a['name'], 'amount' => $native, 'currency' => $a['currency']]);
}
wr('accounts.opening', function () {
    need('accounts'); $amt = n('amount', true, true); if ($amt == 0.0) fail('Enter the opening balance.');
    opening_post(i('account_id', true), $amt, d('date') ?? today());
    return ['posted' => true];
});
wr('accounts.setbalance', function () {
    // The owner types the real balance; the difference is posted as an adjustment so the history stays intact.
    need('accounts'); $id = i('account_id', true); $a = cash_acc_any($id); $new = n('balance', true); $date = d('date') ?? today();
    if ($new < 0) fail('The balance cannot be below zero.');
    $cur = (float)val("SELECT COALESCE(SUM(l.native),0) FROM journal_lines l JOIN journal_entries e ON e.id=l.entry_id WHERE l.account_id=?", [$id]);
    $diff = r2($new - $cur); if (abs($diff) < 0.005) fail('That is already the balance.');
    $pkr = r2($diff * rate_in($a['currency'], $date));
    $eid = post_entry($date, "Balance correction: {$a['name']}", 'opening', $id, [cash_line($a, $pkr, $diff), ['acc' => acc_by_code('3100'), 'cr' => $pkr]]);
    audit('update', 'account_balance', $eid, ['balance' => $cur], ['account' => $a['name'], 'balance' => $new, 'currency' => $a['currency']]);
    return ['old' => $cur, 'new' => $new, 'change' => $diff];
});
rd('accounts.statement', function () {
    need('accounts'); $id = i('id', true); $a = cash_acc_any($id);
    $from = d('from') ?? date('Y-m-01'); $to = d('to') ?? today();
    $open = (float)val("SELECT COALESCE(SUM(l.native),0) FROM journal_lines l JOIN journal_entries e ON e.id=l.entry_id WHERE l.account_id=? AND e.entry_date<?", [$id, $from]);
    $ls = rows("SELECT e.id entry_id,e.entry_date,e.memo,e.source,e.is_void,l.native,l.debit,l.credit FROM journal_lines l JOIN journal_entries e ON e.id=l.entry_id
        WHERE l.account_id=? AND e.entry_date BETWEEN ? AND ? ORDER BY e.entry_date, e.id, l.id", [$id, $from, $to]);
    $bal = $open;
    foreach ($ls as &$l) { $bal = r2($bal + (float)$l['native']); $l['balance'] = $bal; }
    return ['account' => $a, 'from' => $from, 'to' => $to, 'opening' => $open, 'lines' => $ls, 'closing' => $bal];
});
wr('accounts.merge', function () {
    need('accounts'); $from = cash_acc(i('id', true)); $to = cash_acc(i('into', true));
    if ($from['id'] === $to['id']) fail('Choose a different account to merge into.');
    $r = row("SELECT COALESCE(SUM(native),0) n, COALESCE(SUM(debit-credit),0) p FROM journal_lines WHERE account_id=?", [$from['id']]); $n = r2((float)$r['n']); $p = r2((float)$r['p']);
    if ($n < -0.004) fail('This account has a negative balance. Correct it before merging.');
    if ($n > 0.004 || abs($p) > 0.004) {
        $same = $from['currency'] === $to['currency']; $tn = $same ? $n : r2(n('to_amount'));
        if (!$same && $tn <= 0) fail("Enter how much is added to {$to['name']} in {$to['currency']}.");
        $toPkr = $same ? $p : ($to['currency'] === BASE_CUR ? $tn : $p);
        $lines = [cash_line($from, -$p, -$n), cash_line($to, $toPkr, $tn)];
        if (abs($toPkr - $p) > 0.004) $lines[] = ['acc' => acc_by_code('4900'), 'cr' => r2($toPkr - $p)];
        $tid = insert('transfers', ['t_date' => today(), 'from_account' => $from['id'], 'to_account' => $to['id'], 'from_native' => $n, 'to_native' => $tn, 'amount_pkr' => $p, 'fee_pkr' => 0,
            'note' => 'Account merged', 'created_by' => user()['id']]);
        $eid = post_entry(today(), "Merge {$from['name']} into {$to['name']}", 'transfer', $tid, $lines);
        update('transfers', ['entry_id' => $eid], $tid);
    }
    update('gl_accounts', ['active' => 0], (int)$from['id']);
    audit('merge', 'account', $from['id'], ['name' => $from['name'], 'balance' => $n], ['into' => $to['name']]);
    return ['moved' => $n];
});
wr('accounts.transfer', function () {
    need('accounts'); $from = cash_acc(i('from_account', true)); $to = cash_acc(i('to_account', true));
    if ($from['id'] === $to['id']) fail('Choose two different accounts.');
    $date = d('t_date') ?? today(); $fn = n('from_native', true); if ($fn <= 0) fail('Enter the amount to transfer.');
    $rate = rate_in($from['currency'], $date); $pkr = r2($fn * $rate);
    $tn = $to['currency'] === $from['currency'] ? $fn : n('to_native');
    if ($to['currency'] !== $from['currency'] && $tn <= 0) {
        if ($to['currency'] === BASE_CUR) $tn = $pkr; else fail("Enter the amount received in {$to['currency']}.");
    }
    $toPkr = $to['currency'] === BASE_CUR ? r2($tn) : $pkr;
    $fee = n('fee_pkr'); $feeNative = $from['currency'] === BASE_CUR ? $fee : r2($fee / $rate);
    $lines = [cash_line($from, -($pkr + $fee), -($fn + $feeNative)), cash_line($to, $toPkr, $tn)];
    if ($fee > 0) $lines[] = ['acc' => acc_by_code('5900'), 'dr' => $fee];
    if (abs($toPkr - $pkr) > 0.004) $lines[] = ['acc' => acc_by_code('4900'), 'cr' => r2($toPkr - $pkr)];
    $tid = insert('transfers', ['t_date' => $date, 'from_account' => $from['id'], 'to_account' => $to['id'], 'from_native' => $fn, 'to_native' => $tn, 'amount_pkr' => $pkr,
        'fee_pkr' => $fee, 'note' => sn('note'), 'created_by' => user()['id']]);
    $eid = post_entry($date, "Transfer {$from['name']} to {$to['name']}", 'transfer', $tid, $lines);
    update('transfers', ['entry_id' => $eid], $tid);
    audit('create', 'transfer', $tid, null, ['from' => $from['name'], 'to' => $to['name'], 'amount' => $fn, 'currency' => $from['currency']]);
    return ['id' => $tid];
});
wr('accounts.transfer_void', function () {
    need('accounts'); $t = row("SELECT * FROM transfers WHERE id=?", [i('id', true)]); if (!$t || $t['is_void']) fail('Transfer not found.', 404);
    void_entry((int)$t['entry_id']); update('transfers', ['is_void' => 1], (int)$t['id']); audit('void', 'transfer', $t['id'], $t);
    return ['voided' => true];
});
wr('accounts.revalue', function () {
    need('accounts'); $a = cash_acc(i('account_id', true));
    if ($a['currency'] === BASE_CUR) fail('Only foreign currency accounts need revaluing.');
    $date = d('date') ?? today(); $rate = n('fx_rate', true); if ($rate <= 0) fail('Enter the current exchange rate.');
    rate_in($a['currency'], $date);
    $native = (float)val("SELECT COALESCE(SUM(native),0) FROM journal_lines WHERE account_id=?", [$a['id']]);
    $book = (float)val("SELECT COALESCE(SUM(debit-credit),0) FROM journal_lines WHERE account_id=?", [$a['id']]);
    $diff = r2($native * $rate - $book);
    if (abs($diff) < 0.01) return ['diff' => 0];
    $eid = post_entry($date, "Exchange revaluation: {$a['name']} at $rate", 'revalue', (int)$a['id'], [
        ['acc' => (int)$a['id'], 'dr' => $diff, 'cur' => $a['currency'], 'native' => 0, 'rate' => $rate], ['acc' => acc_by_code('4900'), 'cr' => $diff]]);
    audit('create', 'revaluation', $eid, null, ['account' => $a['name'], 'rate' => $rate, 'difference_pkr' => $diff]);
    return ['diff' => $diff];
});
rd('categories.list', function () {
    need('expenses', 'budgets');
    return rows("SELECT id,code,name,is_system,active FROM gl_accounts WHERE type='expense' AND subtype='expense' ORDER BY code");
});
wr('categories.save', function () {
    need('accounts'); $id = i('id'); $d = ['name' => s('name', 120, true), 'active' => in('active', 1) ? 1 : 0];
    if ($id) { $a = category_acc_any($id); update('gl_accounts', $d, $id); audit('update', 'category', $id, array_intersect_key($a, $d), $d); }
    else {
        $next = (int)val("SELECT GREATEST(COALESCE(MAX(CAST(code AS UNSIGNED)),6000),6000)+10 FROM gl_accounts WHERE type='expense' AND code>='6000'");
        $d += ['code' => (string)$next, 'type' => 'expense', 'subtype' => 'expense', 'currency' => BASE_CUR];
        $id = insert('gl_accounts', $d); audit('create', 'category', $id, null, $d);
    }
    return ['id' => $id];
});
function category_acc_any(int $id): array { $a = gl($id); if ($a['type'] !== 'expense' || $a['subtype'] !== 'expense') fail('Not an expense category.'); return $a; }

/* ---------- exchange rates ---------- */
rd('rates.list', function () { need('rates'); return rows("SELECT * FROM exchange_rates ORDER BY rate_date DESC, currency LIMIT 300"); });
wr('rates.save', function () {
    need('rates'); $c = cur(); if ($c === BASE_CUR) fail('PKR is the base currency.');
    $date = d('rate_date') ?? today(); $r = n('rate', true); if ($r <= 0 || $r > 100000) fail('Enter a valid rate.');
    q("INSERT INTO exchange_rates (currency,rate_date,rate) VALUES (?,?,?) ON DUPLICATE KEY UPDATE rate=VALUES(rate)", [$c, $date, $r]);
    audit('update', 'exchange_rate', null, null, ['currency' => $c, 'date' => $date, 'rate' => $r]);
    return ['saved' => true];
});

/* ---------- partners and shareholders (Super Admin only) ---------- */
const SH_TYPES = ['contribution' => ['3000', 1, 'Capital contribution'], 'withdrawal' => ['3200', -1, 'Withdrawal'], 'distribution' => ['3300', -1, 'Profit distribution'],
    'dividend' => ['3300', -1, 'Dividend'], 'loan_in' => ['2200', 1, 'Loan from shareholder'], 'loan_repay' => ['2200', -1, 'Loan repayment']];
rd('shareholders.list', function () {
    need('shareholders');
    $sh = rows("SELECT * FROM shareholders ORDER BY active DESC, name");
    $bal = [];
    foreach (rows("SELECT l.shareholder_id sid, a.code, SUM(l.credit-l.debit) v FROM journal_lines l JOIN gl_accounts a ON a.id=l.account_id
        WHERE l.shareholder_id IS NOT NULL AND a.code IN ('3000','3200','3300','2200') GROUP BY l.shareholder_id, a.code") as $r) $bal[$r['sid']][$r['code']] = (float)$r['v'];
    foreach ($sh as &$s) {
        $b = $bal[$s['id']] ?? [];
        $s['contributed'] = $b['3000'] ?? 0; $s['withdrawn'] = -($b['3200'] ?? 0); $s['distributed'] = -($b['3300'] ?? 0); $s['loan_balance'] = $b['2200'] ?? 0;
    }
    $ytd = pnl_totals(date('Y-01-01'), today());
    return ['shareholders' => $sh, 'profit_ytd' => $ytd['profit'],
        'txns' => rows("SELECT t.*, s.name shareholder, a.name account FROM shareholder_txns t JOIN shareholders s ON s.id=t.shareholder_id JOIN gl_accounts a ON a.id=t.account_id ORDER BY t.txn_date DESC, t.id DESC LIMIT 300")];
});
wr('shareholders.save', function () {
    need('shareholders'); $pct = n('ownership_pct'); $id = i('id') ?? 0;
    if ($pct > 100) fail('Ownership cannot be more than 100%.');
    $active = in('active', 1) ? 1 : 0;
    $others = (float)val("SELECT COALESCE(SUM(ownership_pct),0) FROM shareholders WHERE active=1 AND id<>?", [$id]);
    if ($active && $others + $pct > 100.0005) fail('Total ownership would be more than 100%. Other shareholders already hold ' . $others . '%.');
    return ['id' => save_row('shareholders', ['name' => s('name', 120, true), 'ownership_pct' => $pct, 'email' => email_in('email'), 'phone' => sn('phone', 40), 'notes' => sn('notes', 2000), 'active' => $active], 'shareholder')];
});
wr('shareholders.txn', function () {
    need('shareholders'); $sid = i('shareholder_id', true); $s = row("SELECT * FROM shareholders WHERE id=?", [$sid]); if (!$s) fail('Shareholder not found.', 404);
    $type = opt('type', array_keys(SH_TYPES)); [$code, $sign, $label] = SH_TYPES[$type];
    $acc = cash_acc(i('account_id', true)); $date = d('txn_date') ?? today(); $native = n('amount', true); if ($native <= 0) fail('Enter the amount.');
    $pkr = r2($native * rate_in($acc['currency'], $date));
    if ($type === 'loan_repay') {
        $owed = (float)val("SELECT COALESCE(SUM(l.credit-l.debit),0) FROM journal_lines l WHERE l.shareholder_id=? AND l.account_id=?", [$sid, acc_by_code('2200')]);
        if ($pkr > $owed + 0.004) fail('This is more than the loan balance owed to this shareholder (PKR ' . number_format($owed, 2) . ').');
    }
    $tid = insert('shareholder_txns', ['shareholder_id' => $sid, 'txn_date' => $date, 'type' => $type, 'amount_pkr' => $pkr, 'native' => $native, 'account_id' => $acc['id'], 'note' => sn('note'), 'created_by' => user()['id']]);
    $eid = post_entry($date, "$label: {$s['name']}", 'shareholder', $tid, [cash_line($acc, $sign * $pkr, $sign * $native, ['shareholder' => $sid]),
        ['acc' => acc_by_code($code), $sign > 0 ? 'cr' : 'dr' => $pkr, 'shareholder' => $sid]]);
    update('shareholder_txns', ['entry_id' => $eid], $tid);
    audit('create', 'shareholder_txn', $tid, null, ['shareholder' => $s['name'], 'type' => $type, 'amount_pkr' => $pkr]);
    return ['id' => $tid];
});
wr('shareholders.txn_void', function () {
    need('shareholders'); $t = row("SELECT * FROM shareholder_txns WHERE id=?", [i('id', true)]); if (!$t || $t['is_void']) fail('Transaction not found.', 404);
    void_entry((int)$t['entry_id']); update('shareholder_txns', ['is_void' => 1], (int)$t['id']); audit('void', 'shareholder_txn', $t['id'], $t);
    return ['voided' => true];
});
