<?php
declare(strict_types=1);
defined('ERP') or exit;

const JL = " FROM journal_lines l JOIN journal_entries e ON e.id=l.entry_id JOIN gl_accounts a ON a.id=l.account_id ";

function monthly_series(string $from, string $to): array {
    $map = [];
    foreach (rows("SELECT DATE_FORMAT(e.entry_date,'%Y-%m') m, SUM(CASE WHEN a.type='income' THEN l.credit-l.debit ELSE 0 END) income, SUM(CASE WHEN a.type='expense' THEN l.debit-l.credit ELSE 0 END) expense"
        . JL . "WHERE e.entry_date BETWEEN ? AND ? GROUP BY m", [$from, $to]) as $r) $map[$r['m']] = $r;
    $cash = [];
    foreach (rows("SELECT DATE_FORMAT(e.entry_date,'%Y-%m') m, SUM(l.debit) cin, SUM(l.credit) cout" . JL . "WHERE a.subtype='cash' AND e.source<>'transfer' AND e.entry_date BETWEEN ? AND ? GROUP BY m", [$from, $to]) as $r) $cash[$r['m']] = $r;
    $out = [];
    for ($m = substr($from, 0, 7); $m <= substr($to, 0, 7); $m = date('Y-m', strtotime("$m-01 +1 month"))) {
        $i = (float)($map[$m]['income'] ?? 0); $x = (float)($map[$m]['expense'] ?? 0);
        $out[] = ['month' => $m, 'label' => date('M y', strtotime("$m-01")), 'income' => r2($i), 'expense' => r2($x), 'profit' => r2($i - $x),
            'cash_in' => r2((float)($cash[$m]['cin'] ?? 0)), 'cash_out' => r2((float)($cash[$m]['cout'] ?? 0))];
    }
    return $out;
}
function budget_rows(string $p): array {
    [$from, $to] = month_bounds($p);
    $act = [];
    foreach (rows("SELECT l.account_id id, SUM(l.debit-l.credit) v" . JL . "WHERE a.type='expense' AND e.entry_date BETWEEN ? AND ? GROUP BY l.account_id", [$from, $to]) as $r) $act[$r['id']] = (float)$r['v'];
    $out = [];
    foreach (rows("SELECT g.id, g.name, COALESCE(bm.amount, bd.amount, 0) budget, bm.id IS NOT NULL month_specific FROM gl_accounts g
        LEFT JOIN budgets bm ON bm.category_id=g.id AND bm.period=? LEFT JOIN budgets bd ON bd.category_id=g.id AND bd.period='*' WHERE g.type='expense' AND g.active=1 ORDER BY g.code", [$p]) as $r) {
        $r['budget'] = (float)$r['budget']; $r['actual'] = r2($act[$r['id']] ?? 0);
        $r['pct'] = $r['budget'] > 0 ? round($r['actual'] / $r['budget'] * 100, 1) : null;
        $r['state'] = $r['pct'] === null ? 'none' : ($r['pct'] >= 100 ? 'over' : ($r['pct'] >= 80 ? 'warn' : 'ok'));
        $out[] = $r;
    }
    return $out;
}
function alerts(): array {
    $a = [];
    if (can('invoices')) {
        $r = row("SELECT COUNT(*) c, COALESCE(SUM((total-paid)*fx_rate),0) v FROM invoices i LEFT JOIN projects p ON p.id=i.project_id WHERE i.status IN ('issued','partial') AND i.due_date < CURDATE() AND COALESCE(p.status,'') NOT IN ('on_hold','cancelled')");
        if ($r['c']) $a[] = ['level' => 'bad', 'text' => "{$r['c']} payment(s) from clients are overdue, PKR " . number_format((float)$r['v']) . ' pending', 'link' => 'due'];
        $r = row("SELECT COUNT(*) c FROM invoices WHERE status IN ('issued','partial') AND due_date BETWEEN CURDATE() AND CURDATE() + INTERVAL 7 DAY");
        if ($r['c']) $a[] = ['level' => 'warn', 'text' => "{$r['c']} client payment(s) fall due within 7 days", 'link' => 'due'];
    }
    if (can('subscriptions')) {
        $r = row("SELECT SUM(next_due < CURDATE()) late, SUM(next_due BETWEEN CURDATE() AND CURDATE() + INTERVAL 7 DAY) soon FROM subscriptions WHERE active=1");
        if ((int)$r['late']) $a[] = ['level' => 'bad', 'text' => "{$r['late']} recurring payment(s) are overdue", 'link' => 'subscriptions'];
        if ((int)$r['soon']) $a[] = ['level' => 'warn', 'text' => "{$r['soon']} recurring payment(s) are due within 7 days", 'link' => 'subscriptions'];
    }
    if (can('expenses.approve')) {
        $c = (int)val("SELECT COUNT(*) FROM expenses WHERE status='pending'");
        if ($c) $a[] = ['level' => 'info', 'text' => "$c expense(s) are waiting for approval", 'link' => 'expenses'];
        $c = (int)val("SELECT COUNT(*) FROM expenses WHERE status IN ('approved','partial') AND due_date IS NOT NULL AND due_date < CURDATE()");
        if ($c) $a[] = ['level' => 'bad', 'text' => "$c bill(s) are past their due date", 'link' => 'expenses'];
    }
    if (can('budgets')) foreach (budget_rows(date('Y-m')) as $b)
        if ($b['state'] === 'over' || $b['state'] === 'warn') $a[] = ['level' => $b['state'] === 'over' ? 'bad' : 'warn', 'text' => "{$b['name']} budget is at {$b['pct']}% this month", 'link' => 'budgets'];
    if (can('payroll')) {
        $r = row("SELECT COUNT(*) c FROM payslips s JOIN payroll_runs r ON r.id=s.run_id WHERE r.status='finalized' AND s.net>s.paid");
        if ($r['c']) $a[] = ['level' => 'warn', 'text' => "{$r['c']} salary payment(s) are still unpaid", 'link' => 'payroll'];
    }
    if (can('attendance')) { $c = (int)val("SELECT COUNT(*) FROM leaves WHERE status='pending'"); if ($c) $a[] = ['level' => 'info', 'text' => "$c leave request(s) are waiting for a decision", 'link' => 'attendance']; }
    $u = user();
    if ($u && !$u['totp_enabled'] && in_array($u['role'], ['super_admin', 'finance', 'hr'], true)) $a[] = ['level' => 'warn', 'text' => 'Two-step verification is off for your account. Turn it on to protect company finances.', 'link' => 'account'];
    return $a;
}
rd('alerts.list', function () { need('self'); return alerts(); });

rd('dashboard.get', function () {
    need('dashboard'); $p = period(); [$from, $to] = month_bounds($p);
    $m = pnl_totals($from, $to); $y = pnl_totals(substr($p, 0, 4) . '-01-01', $to);
    $start = date('Y-m-01', strtotime("$from -11 months"));
    $cash = cash_accounts();
    // Salaries of the month that Payroll has not been run for yet, so they are not left out of the picture.
    $staff = val("SELECT id FROM payroll_runs WHERE period=?", [$p]) || $p > date('Y-m') ? [] :
        rows("SELECT name, salary FROM employees WHERE status IN ('active','on_leave') AND salary>0 AND (join_date IS NULL OR join_date<=?) AND (end_date IS NULL OR end_date>=?) ORDER BY name", [$to, $from]);
    return ['period' => $p, 'month' => $m, 'ytd' => $y, 'total_revenue' => pnl_totals('2000-01-01', max($to, today()))['income'],
        'salary_expected' => r2(array_sum(array_map(fn($e) => (float)$e['salary'], $staff))), 'salary_staff' => count($staff),
        'expense_paid' => r2((float)val("SELECT COALESCE(SUM(amount_pkr),0) FROM expense_payments WHERE is_void=0 AND pay_date BETWEEN ? AND ?", [$from, $to])
            + (float)val("SELECT COALESCE(SUM(amount),0) FROM payslip_payments WHERE is_void=0 AND pay_date BETWEEN ? AND ?", [$from, $to])
            + (float)val("SELECT COALESCE(SUM(amount),0) FROM salary_advances WHERE is_void=0 AND adv_date BETWEEN ? AND ?", [$from, $to])),
        'due_month' => (float)val("SELECT COALESCE(SUM((i.total-i.paid)*i.fx_rate),0) FROM invoices i LEFT JOIN projects p ON p.id=i.project_id
            WHERE i.status IN ('issued','partial') AND i.due_date<=? AND COALESCE(p.status,'') NOT IN ('on_hold','cancelled')", [$to]),
        'due_month_count' => (int)val("SELECT COUNT(DISTINCT i.client_id, COALESCE(i.project_id,0)) FROM invoices i LEFT JOIN projects p ON p.id=i.project_id
            WHERE i.status IN ('issued','partial') AND i.due_date<=? AND COALESCE(p.status,'') NOT IN ('on_hold','cancelled')", [$to]),
        'receivables' => r2(account_balance('1100')), 'payables' => r2(-account_balance('2000')), 'salaries_payable' => r2(-account_balance('2100')),
        'cash_total' => r2(array_sum(array_column($cash, 'value_pkr'))), 'accounts' => $cash, 'series' => monthly_series($start, $to),
        'cash_in' => (float)val("SELECT COALESCE(SUM(l.debit),0)" . JL . "WHERE a.subtype='cash' AND e.source<>'transfer' AND e.entry_date BETWEEN ? AND ?", [$from, $to]),
        'cash_out' => (float)val("SELECT COALESCE(SUM(l.credit),0)" . JL . "WHERE a.subtype='cash' AND e.source<>'transfer' AND e.entry_date BETWEEN ? AND ?", [$from, $to]),
        'top_expenses' => rows("SELECT a.name, SUM(l.debit-l.credit) v" . JL . "WHERE a.type='expense' AND e.entry_date BETWEEN ? AND ? GROUP BY a.id HAVING v<>0 ORDER BY v DESC LIMIT 6", [$from, $to]),
        'recent' => rows("SELECT e.id, e.entry_date, e.memo, e.source, SUM(l.debit) amount FROM journal_entries e JOIN journal_lines l ON l.entry_id=e.id GROUP BY e.id ORDER BY e.id DESC LIMIT 8"),
        'open_invoices' => rows("SELECT i.id,i.number,i.due_date,i.status,i.currency,i.total-i.paid balance,c.name client,p.status project_status FROM invoices i JOIN clients c ON c.id=i.client_id LEFT JOIN projects p ON p.id=i.project_id WHERE i.status IN ('issued','partial') ORDER BY i.due_date LIMIT 6"),
        'alerts' => alerts()];
});
rd('analytics.get', function () {
    need('analytics'); $from = d('from') ?? date('Y-01-01'); $to = d('to') ?? today();
    return ['from' => $from, 'to' => $to, 'series' => monthly_series(date('Y-m-01', strtotime($from)), $to), 'totals' => pnl_totals($from, $to),
        'by_client' => rows("SELECT c.name, SUM(l.credit-l.debit) v" . JL . "JOIN clients c ON c.id=l.client_id WHERE a.type='income' AND a.subtype<>'fx' AND e.entry_date BETWEEN ? AND ? GROUP BY c.id HAVING v<>0 ORDER BY v DESC LIMIT 10", [$from, $to]),
        'by_category' => rows("SELECT a.name, SUM(l.debit-l.credit) v" . JL . "WHERE a.type='expense' AND e.entry_date BETWEEN ? AND ? GROUP BY a.id HAVING v<>0 ORDER BY v DESC", [$from, $to]),
        'by_currency' => rows("SELECT i.currency name, SUM(i.total*i.fx_rate) v, SUM(i.total) native FROM invoices i WHERE i.status IN " . INV_LIVE . " AND i.issue_date BETWEEN ? AND ? GROUP BY i.currency ORDER BY v DESC", [$from, $to]),
        'by_service' => rows("SELECT COALESCE(NULLIF(p.service,''),'Not set') name, SUM(i.total*i.fx_rate) v FROM invoices i LEFT JOIN projects p ON p.id=i.project_id WHERE i.status IN " . INV_LIVE . " AND i.issue_date BETWEEN ? AND ? GROUP BY COALESCE(NULLIF(p.service,''),'Not set') ORDER BY v DESC LIMIT 10", [$from, $to]),
        'by_method' => rows("SELECT COALESCE(NULLIF(pm.method,''),'Not set') name, SUM(pm.amount*i.fx_rate) v FROM payments pm JOIN invoices i ON i.id=pm.invoice_id WHERE pm.is_void=0 AND pm.pay_date BETWEEN ? AND ? GROUP BY name ORDER BY v DESC", [$from, $to])];
});

/* ---------- budgets ---------- */
rd('budgets.list', function () { need('budgets'); $p = period(); return ['period' => $p, 'rows' => budget_rows($p)]; });
wr('budgets.save', function () {
    need('budgets'); $cat = gl((int)i('category_id', true)); if ($cat['type'] !== 'expense') fail('Choose an expense category.');
    $p = in('scope') === 'month' ? period() : '*'; $amt = n('amount');
    if ($amt <= 0) q("DELETE FROM budgets WHERE category_id=? AND period=?", [$cat['id'], $p]);
    else q("INSERT INTO budgets (category_id,period,amount) VALUES (?,?,?) ON DUPLICATE KEY UPDATE amount=VALUES(amount)", [$cat['id'], $p, $amt]);
    audit('update', 'budget', $cat['id'], null, ['category' => $cat['name'], 'period' => $p, 'amount' => $amt]);
    return ['saved' => true];
});

/* ---------- all transactions (general ledger) ---------- */
rd('transactions.list', function () {
    need('transactions'); $from = d('from') ?? date('Y-m-01'); $to = d('to') ?? today(); $w = ['e.entry_date BETWEEN ? AND ?']; $p = [$from, $to];
    if ($a = i('account_id')) { $w[] = 'e.id IN (SELECT entry_id FROM journal_lines WHERE account_id=?)'; $p[] = $a; }
    if ($s = s('source', 30)) { $w[] = 'e.source=?'; $p[] = $s; }
    if ($t = s('q', 80)) { $w[] = 'e.memo LIKE ?'; $p[] = '%' . addcslashes($t, '%_\\') . '%'; }
    $rs = rows("SELECT e.id, e.entry_date, e.memo, e.source, e.is_void, e.void_of, u.name user, a.code, a.name account, l.debit, l.credit, l.currency, l.native
        FROM journal_entries e JOIN journal_lines l ON l.entry_id=e.id JOIN gl_accounts a ON a.id=l.account_id LEFT JOIN users u ON u.id=e.created_by
        WHERE " . implode(' AND ', $w) . " ORDER BY e.entry_date DESC, e.id DESC, l.id LIMIT 3000", $p);
    return ['from' => $from, 'to' => $to, 'rows' => $rs, 'accounts' => rows("SELECT id, CONCAT(code,' ',name) name FROM gl_accounts ORDER BY code")];
});

/* ---------- financial reports ---------- */
function rep(string $title, array $cols, array $rws, ?array $total = null, string $note = ''): array { return compact('title', 'cols', 'rws', 'total', 'note'); }
function sum_cols(array $rws, array $keys, string $labelKey, string $label = 'Total'): array {
    $t = [$labelKey => $label]; foreach ($keys as $k) $t[$k] = r2(array_sum(array_map(fn($r) => (float)($r[$k] ?? 0), $rws))); return $t;
}
rd('reports.get', function () {
    need('reports'); $type = s('type', 40, true); $from = d('from') ?? date('Y-01-01'); $to = d('to') ?? today();
    if ($to < $from) fail('The end date is before the start date.');
    $M = 'money'; $range = "$from to $to";
    switch ($type) {
    case 'income_statement': case 'pnl': {
        $rs = rows("SELECT a.type, a.code, a.name, SUM(CASE WHEN a.type='income' THEN l.credit-l.debit ELSE l.debit-l.credit END) v" . JL . "WHERE a.type IN ('income','expense') AND e.entry_date BETWEEN ? AND ? GROUP BY a.id HAVING v<>0 ORDER BY a.code", [$from, $to]);
        $out = []; $inc = 0; $exp = 0;
        $out[] = ['name' => 'INCOME', 'head' => 1];
        foreach ($rs as $r) if ($r['type'] === 'income') { $out[] = ['name' => $r['name'], 'amount' => (float)$r['v']]; $inc += (float)$r['v']; }
        $out[] = ['name' => 'Total income', 'amount' => r2($inc), 'bold' => 1]; $out[] = ['name' => 'EXPENSES', 'head' => 1];
        foreach ($rs as $r) if ($r['type'] === 'expense') { $out[] = ['name' => $r['name'], 'amount' => (float)$r['v']]; $exp += (float)$r['v']; }
        $out[] = ['name' => 'Total expenses', 'amount' => r2($exp), 'bold' => 1];
        return rep(($type === 'pnl' ? 'Profit and Loss' : 'Income Statement') . " ($range)", [['name', 'Account'], ['amount', 'Amount (PKR)', $M]], $out, ['name' => 'Net profit', 'amount' => r2($inc - $exp)],
            'Accrual basis: revenue counts when the invoice is issued, expenses when they are approved.');
    }
    case 'expense_report': {
        $rs = rows("SELECT x.expense_date, x.title, g.name category, COALESCE(v.name,'') vendor, COALESCE(p.name,'') project, x.status, x.currency, x.amount, x.amount_pkr, x.paid_pkr FROM expenses x JOIN gl_accounts g ON g.id=x.category_id
            LEFT JOIN vendors v ON v.id=x.vendor_id LEFT JOIN projects p ON p.id=x.project_id WHERE x.status IN " . EXP_LIVE . " AND x.expense_date BETWEEN ? AND ? ORDER BY x.expense_date", [$from, $to]);
        return rep("Expense Report ($range)", [['expense_date', 'Date', 'date'], ['title', 'Title'], ['category', 'Category'], ['vendor', 'Vendor'], ['project', 'Project'], ['status', 'Status'], ['amount_pkr', 'Amount (PKR)', $M], ['paid_pkr', 'Paid (PKR)', $M]],
            $rs, sum_cols($rs, ['amount_pkr', 'paid_pkr'], 'title'), 'Salaries are in the Salary Report. This list covers approved expenses.');
    }
    case 'cashflow': {
        $open = (float)val("SELECT COALESCE(SUM(l.debit-l.credit),0)" . JL . "WHERE a.subtype='cash' AND e.entry_date<?", [$from]);
        $rs = rows("SELECT e.source, SUM(l.debit) cash_in, SUM(l.credit) cash_out, SUM(l.debit-l.credit) net" . JL . "WHERE a.subtype='cash' AND e.source<>'transfer' AND e.entry_date BETWEEN ? AND ? GROUP BY e.source ORDER BY net DESC", [$from, $to]);
        $names = ['payment' => 'Client payments', 'income' => 'Other income', 'expense_payment' => 'Expenses paid', 'salary_payment' => 'Salaries paid', 'advance' => 'Salary advances', 'shareholder' => 'Shareholders and partners',
            'opening' => 'Opening balances', 'revalue' => 'Exchange revaluation'];
        foreach ($rs as &$r) $r['source'] = $names[$r['source']] ?? ucfirst(str_replace('_', ' ', $r['source']));
        unset($r);
        $tr = (float)val("SELECT COALESCE(SUM(l.debit-l.credit),0)" . JL . "WHERE a.subtype='cash' AND e.source='transfer' AND e.entry_date BETWEEN ? AND ?", [$from, $to]);
        if (abs($tr) > 0.004) $rs[] = ['source' => 'Transfer fees and exchange differences', 'cash_in' => max($tr, 0), 'cash_out' => max(-$tr, 0), 'net' => $tr];
        array_unshift($rs, ['source' => 'Opening cash balance', 'net' => r2($open), 'bold' => 1]);
        $net = array_sum(array_map(fn($r) => (float)($r['net'] ?? 0), $rs));
        return rep("Cash Flow ($range)", [['source', 'Movement'], ['cash_in', 'Cash in', $M], ['cash_out', 'Cash out', $M], ['net', 'Net (PKR)', $M]], $rs, ['source' => 'Closing cash balance', 'net' => r2($net)],
            'Cash basis, at the booked PKR value. Transfers between your own accounts are not counted as income or expense.');
    }
    case 'salary': {
        $rs = rows("SELECT r.period, e.name, e.designation, s.basic, s.bonus, s.overtime, s.deduction, s.tax, s.advance_recovery, s.net, s.paid, s.net-s.paid unpaid FROM payslips s JOIN payroll_runs r ON r.id=s.run_id JOIN employees e ON e.id=s.employee_id
            WHERE r.status='finalized' AND r.period BETWEEN ? AND ? ORDER BY r.period, e.name", [substr($from, 0, 7), substr($to, 0, 7)]);
        return rep("Salary Report ($range)", [['period', 'Month'], ['name', 'Employee'], ['designation', 'Designation'], ['basic', 'Basic', $M], ['bonus', 'Bonus', $M], ['overtime', 'Overtime', $M], ['deduction', 'Deductions', $M], ['tax', 'Tax', $M],
            ['advance_recovery', 'Advance recovered', $M], ['net', 'Net pay', $M], ['paid', 'Paid', $M], ['unpaid', 'Unpaid', $M]], $rs, sum_cols($rs, ['basic', 'bonus', 'overtime', 'deduction', 'tax', 'advance_recovery', 'net', 'paid', 'unpaid'], 'name'),
            'An advance is paid once from cash and then recovered from net pay. It is never counted as a second salary expense.');
    }
    case 'client_payments': {
        $rs = rows("SELECT pm.pay_date, c.name client, i.number, i.currency, pm.amount, pm.wht, a.name account, COALESCE(pm.method,'') method, ROUND((pm.amount+pm.wht)*i.fx_rate,2) pkr FROM payments pm JOIN invoices i ON i.id=pm.invoice_id
            JOIN clients c ON c.id=pm.client_id JOIN gl_accounts a ON a.id=pm.account_id WHERE pm.is_void=0 AND pm.pay_date BETWEEN ? AND ? ORDER BY pm.pay_date", [$from, $to]);
        return rep("Client Payment Report ($range)", [['pay_date', 'Date', 'date'], ['client', 'Client'], ['number', 'Invoice'], ['currency', 'Currency'], ['amount', 'Received', $M], ['wht', 'Tax withheld', $M], ['account', 'Account'], ['method', 'Method'], ['pkr', 'Value (PKR)', $M]],
            $rs, sum_cols($rs, ['pkr'], 'client'));
    }
    case 'project_profit': {
        $rs = array_map(fn($p) => ['project' => $p['name'], 'client' => $p['client'] ?? '', 'status' => $p['status'], 'revenue_pkr' => (float)$p['revenue_pkr'], 'expenses_pkr' => (float)$p['expenses_pkr'], 'labour_pkr' => (float)$p['labour_pkr'],
            'profit_pkr' => r2((float)$p['revenue_pkr'] - (float)$p['expenses_pkr'] - (float)$p['labour_pkr']),
            'margin' => (float)$p['revenue_pkr'] > 0 ? round(((float)$p['revenue_pkr'] - (float)$p['expenses_pkr'] - (float)$p['labour_pkr']) / (float)$p['revenue_pkr'] * 100, 1) . '%' : ''], rows(project_sql() . " ORDER BY p.name"));
        return rep('Project Profitability (all time)', [['project', 'Project'], ['client', 'Client'], ['status', 'Status'], ['revenue_pkr', 'Invoiced (PKR)', $M], ['expenses_pkr', 'Direct expenses', $M], ['labour_pkr', 'Labour cost', $M], ['profit_pkr', 'Profit', $M], ['margin', 'Margin']],
            $rs, sum_cols($rs, ['revenue_pkr', 'expenses_pkr', 'labour_pkr', 'profit_pkr'], 'project'), 'Labour cost is a management allocation you enter on each project. It is not posted to the ledger a second time.');
    }
    case 'expense_categories': {
        $rs = rows("SELECT a.name category, SUM(l.debit-l.credit) amount" . JL . "WHERE a.type='expense' AND e.entry_date BETWEEN ? AND ? GROUP BY a.id HAVING amount<>0 ORDER BY amount DESC", [$from, $to]);
        $tot = array_sum(array_column($rs, 'amount'));
        foreach ($rs as &$r) $r['share'] = $tot > 0 ? round((float)$r['amount'] / $tot * 100, 1) . '%' : '';
        return rep("Expense Category Report ($range)", [['category', 'Category'], ['amount', 'Amount (PKR)', $M], ['share', 'Share']], $rs, sum_cols($rs, ['amount'], 'category'));
    }
    case 'receivables': {
        $rs = rows("SELECT c.name client, i.number, i.issue_date, i.due_date, i.currency, i.total, i.paid, i.total-i.paid balance, ROUND((i.total-i.paid)*i.fx_rate,2) balance_pkr, GREATEST(DATEDIFF(CURDATE(), i.due_date),0) days_overdue, p.status pstatus
            FROM invoices i JOIN clients c ON c.id=i.client_id LEFT JOIN projects p ON p.id=i.project_id WHERE i.status IN ('issued','partial') ORDER BY i.due_date");
        foreach ($rs as &$r) { $ps = $r['pstatus']; unset($r['pstatus']); if ($ps === 'on_hold' || $ps === 'cancelled') { $r['days_overdue'] = 0; $r['age'] = $ps === 'on_hold' ? 'Project paused' : 'Project cancelled'; continue; } $dd = (int)$r['days_overdue']; $r['age'] = $dd === 0 ? 'Not due' : ($dd <= 30 ? '1-30 days' : ($dd <= 60 ? '31-60 days' : ($dd <= 90 ? '61-90 days' : 'Over 90 days'))); }
        return rep('Receivables Report (as of today)', [['client', 'Client'], ['number', 'Invoice'], ['issue_date', 'Issued', 'date'], ['due_date', 'Due', 'date'], ['currency', 'Currency'], ['total', 'Total', $M], ['paid', 'Received', $M], ['balance', 'Balance', $M],
            ['balance_pkr', 'Balance (PKR)', $M], ['age', 'Age']], $rs, sum_cols($rs, ['balance_pkr'], 'client'));
    }
    case 'payables': {
        $rs = rows("SELECT 'Expense' kind, x.title name, COALESCE(v.name,'') party, x.expense_date dt, x.due_date, x.amount_pkr-x.paid_pkr balance FROM expenses x LEFT JOIN vendors v ON v.id=x.vendor_id WHERE x.status IN ('approved','partial')
            UNION ALL SELECT 'Salary', CONCAT('Salary ', r.period), e.name, NULL, NULL, s.net-s.paid FROM payslips s JOIN payroll_runs r ON r.id=s.run_id JOIN employees e ON e.id=s.employee_id WHERE r.status='finalized' AND s.net>s.paid");
        $tax = r2(-account_balance('2150')); if (abs($tax) > 0.004) $rs[] = ['kind' => 'Tax', 'name' => 'Payroll tax withheld, to be deposited', 'party' => 'Tax authority', 'dt' => null, 'due_date' => null, 'balance' => $tax];
        $loan = r2(-account_balance('2200')); if (abs($loan) > 0.004) $rs[] = ['kind' => 'Loan', 'name' => 'Shareholder loans', 'party' => 'Shareholders', 'dt' => null, 'due_date' => null, 'balance' => $loan];
        return rep('Payables Report (as of today)', [['kind', 'Type'], ['name', 'Item'], ['party', 'Owed to'], ['dt', 'Date', 'date'], ['due_date', 'Due', 'date'], ['balance', 'Unpaid (PKR)', $M]], $rs, sum_cols($rs, ['balance'], 'name'));
    }
    case 'annual': {
        $y = (int)substr($to, 0, 4); $rs = monthly_series("$y-01-01", "$y-12-31");
        return rep("Annual Financial Summary $y", [['label', 'Month'], ['income', 'Income', $M], ['expense', 'Expenses', $M], ['profit', 'Net profit', $M], ['cash_in', 'Cash in', $M], ['cash_out', 'Cash out', $M]], $rs,
            sum_cols($rs, ['income', 'expense', 'profit', 'cash_in', 'cash_out'], 'label'));
    }
    case 'tax': {
        $rs = rows("SELECT 'Tax withheld by clients (claimable)' kind, c.name party, SUM(l.debit-l.credit) amount" . JL . "LEFT JOIN clients c ON c.id=l.client_id WHERE a.code='1160' AND e.entry_date BETWEEN ? AND ? GROUP BY l.client_id HAVING amount<>0", [$from, $to]);
        $rs = array_merge($rs, rows("SELECT 'Tax deducted from salaries (payable)' kind, em.name party, SUM(l.credit-l.debit) amount" . JL . "LEFT JOIN employees em ON em.id=l.employee_id WHERE a.code='2150' AND e.entry_date BETWEEN ? AND ? GROUP BY l.employee_id HAVING amount<>0", [$from, $to]));
        return rep("Tax and Withholding Report ($range)", [['kind', 'Type'], ['party', 'Client or employee'], ['amount', 'Amount (PKR)', $M]], $rs, null,
            'This report lists the tax amounts recorded in the system. Have your tax adviser confirm what to file with FBR.');
    }
    case 'balance_sheet': {
        $rs = rows("SELECT a.type, a.code, a.name, SUM(CASE WHEN a.type='asset' THEN l.debit-l.credit ELSE l.credit-l.debit END) v" . JL . "WHERE a.type IN ('asset','liability','equity') AND e.entry_date<=? GROUP BY a.id HAVING v<>0 ORDER BY a.code", [$to]);
        $ret = (float)val("SELECT COALESCE(SUM(l.credit-l.debit),0)" . JL . "WHERE a.type IN ('income','expense') AND e.entry_date<=?", [$to]);
        $out = []; $tot = ['asset' => 0, 'liability' => 0, 'equity' => 0];
        foreach (['asset' => 'ASSETS', 'liability' => 'LIABILITIES', 'equity' => 'EQUITY'] as $t => $lab) {
            $out[] = ['name' => $lab, 'head' => 1];
            foreach ($rs as $r) if ($r['type'] === $t) { $out[] = ['name' => $r['name'], 'amount' => (float)$r['v']]; $tot[$t] += (float)$r['v']; }
            if ($t === 'equity') { $out[] = ['name' => 'Retained profit to date', 'amount' => r2($ret)]; $tot[$t] += $ret; }
            $out[] = ['name' => 'Total ' . strtolower($lab), 'amount' => r2($tot[$t]), 'bold' => 1];
        }
        return rep("Balance Sheet (as of $to)", [['name', 'Account'], ['amount', 'Amount (PKR)', $M]], $out, ['name' => 'Liabilities + equity', 'amount' => r2($tot['liability'] + $tot['equity'])], 'Assets must equal liabilities plus equity.');
    }
    case 'trial_balance': {
        $rs = rows("SELECT a.code, a.name, GREATEST(SUM(l.debit-l.credit),0) debit, GREATEST(SUM(l.credit-l.debit),0) credit" . JL . "WHERE e.entry_date<=? GROUP BY a.id HAVING debit<>0 OR credit<>0 ORDER BY a.code", [$to]);
        return rep("Trial Balance (as of $to)", [['code', 'Code'], ['name', 'Account'], ['debit', 'Debit', $M], ['credit', 'Credit', $M]], $rs, sum_cols($rs, ['debit', 'credit'], 'name'));
    }
    }
    fail('Unknown report.');
});
