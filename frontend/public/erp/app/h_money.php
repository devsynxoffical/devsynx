<?php
declare(strict_types=1);
defined('ERP') or exit;

/* ================= invoices and client payments ================= */
function next_invoice_no(): string {
    $n = (int)val("SELECT v FROM settings WHERE k='invoice_seq' FOR UPDATE") + 1;
    q("INSERT INTO settings (k,v) VALUES ('invoice_seq',?) ON DUPLICATE KEY UPDATE v=VALUES(v)", [(string)$n]);
    return (string)setting('invoice_prefix', 'DSX-') . str_pad((string)$n, 4, '0', STR_PAD_LEFT);
}
function due_from(string $date): string { return date('Y-m-d', strtotime($date . ' +' . (int)setting('invoice_due_days', '7') . ' days')); }

function invoice_create(int $clientId, ?int $projectId, string $date, ?string $due, string $cur, float $rate, array $items, ?string $notes, bool $issue, ?string $period = null): int {
    if (!val("SELECT id FROM clients WHERE id=?", [$clientId])) fail('Choose a client.');
    $total = 0.0; $clean = [];
    foreach ($items as $it) {
        $desc = trim((string)($it['description'] ?? '')); $qty = (float)($it['qty'] ?? 1); $up = (float)($it['unit_price'] ?? 0);
        if ($desc === '' && $up == 0.0) continue;
        if ($desc === '' || $qty <= 0 || $up < 0) fail('Each invoice line needs a description, a quantity and a price.');
        $amt = r2($qty * $up); $total += $amt;
        $clean[] = ['description' => mb_substr($desc, 0, 255), 'qty' => $qty, 'unit_price' => $up, 'amount' => $amt];
    }
    $total = r2($total);
    if ($total <= 0) fail('The invoice total must be more than zero.');
    $id = insert('invoices', ['number' => next_invoice_no(), 'client_id' => $clientId, 'project_id' => $projectId, 'issue_date' => $date, 'due_date' => $due ?? due_from($date),
        'currency' => $cur, 'fx_rate' => $rate, 'total' => $total, 'status' => 'draft', 'period' => $period, 'notes' => $notes, 'created_by' => user()['id'] ?? null]);
    foreach ($clean as $it) insert('invoice_items', ['invoice_id' => $id] + $it);
    audit('create', 'invoice', $id, null, ['total' => $total, 'currency' => $cur, 'client_id' => $clientId, 'period' => $period]);
    if ($issue) invoice_issue($id);
    return $id;
}
function invoice_issue(int $id): void {
    $v = row("SELECT * FROM invoices WHERE id=? FOR UPDATE", [$id]);
    if (!$v || $v['status'] !== 'draft') fail('Only a draft invoice can be issued.');
    $pkr = r2((float)$v['total'] * (float)$v['fx_rate']);
    $tag = ['cur' => $v['currency'], 'rate' => $v['fx_rate'], 'client' => $v['client_id'], 'project' => $v['project_id']];
    $eid = post_entry($v['issue_date'], "Invoice {$v['number']}", 'invoice', $id, [
        ['acc' => acc_by_code('1100'), 'dr' => $pkr, 'native' => (float)$v['total']] + $tag,
        ['acc' => acc_by_code('4000'), 'cr' => $pkr, 'native' => -(float)$v['total']] + $tag]);
    update('invoices', ['status' => 'issued', 'entry_id' => $eid], $id);
    audit('issue', 'invoice', $id, null, ['number' => $v['number'], 'pkr' => $pkr]);
}
/* Change the amount of an issued single-line invoice, re-posting its revenue entry. Payments already recorded stay as they are. */
function invoice_retotal(int $id, float $new): void {
    $v = row("SELECT * FROM invoices WHERE id=? FOR UPDATE", [$id]); $new = r2($new);
    if (!$v || !in_array($v['status'], ['issued', 'partial', 'paid'], true)) fail('This invoice cannot be changed.');
    if ($new <= 0) fail('The amount must be more than zero.');
    if ($new < (float)$v['paid'] - 0.004) fail("Invoice {$v['number']} already has " . number_format((float)$v['paid']) . " {$v['currency']} received, so the amount cannot be lower than that.");
    void_entry((int)$v['entry_id']);
    q("UPDATE invoice_items SET qty=1, unit_price=?, amount=? WHERE invoice_id=?", [$new, $new, $id]);
    $pkr = r2($new * (float)$v['fx_rate']); $tag = ['cur' => $v['currency'], 'rate' => $v['fx_rate'], 'client' => $v['client_id'], 'project' => $v['project_id']];
    $eid = post_entry($v['issue_date'], "Invoice {$v['number']} (amount changed)", 'invoice', $id, [
        ['acc' => acc_by_code('1100'), 'dr' => $pkr, 'native' => $new] + $tag, ['acc' => acc_by_code('4000'), 'cr' => $pkr, 'native' => -$new] + $tag]);
    $paid = (float)$v['paid'];
    update('invoices', ['total' => $new, 'entry_id' => $eid, 'status' => $paid >= $new - 0.004 ? 'paid' : ($paid > 0.004 ? 'partial' : 'issued')], $id);
    audit('update', 'invoice', $id, ['total' => $v['total']], ['total' => $new, 'number' => $v['number']]);
}
/** $legacy: money received before this system existed, settled against opening equity instead of a cash account. */
function invoice_pay(int $invId, string $date, float $amount, float $wht, int $accId, float $recvNative, float $rateIn, ?string $method, ?string $ref, bool $legacy = false): int {
    $v = row("SELECT * FROM invoices WHERE id=? FOR UPDATE", [$invId]);
    if (!$v || !in_array($v['status'], ['issued', 'partial'], true)) fail('This invoice cannot take a payment.');
    $due = r2((float)$v['total'] - (float)$v['paid']); $settle = r2($amount + $wht);
    if ($amount < 0 || $wht < 0 || $settle <= 0) fail('Enter the amount received.');
    if ($settle > $due + 0.005) fail("This is more than the balance due ({$v['currency']} " . number_format($due, 2) . ').');
    if ($date < $v['issue_date']) fail('The payment date is before the invoice date.');
    $cur = $v['currency']; $ir = (float)$v['fx_rate'];
    $acc = $legacy ? gl($accId) : cash_acc($accId);
    if ($legacy) { $cashPkr = r2($amount * $ir); $native = $cashPkr; $rate = 1.0; }
    elseif ($acc['currency'] === $cur) {
        $native = $amount; $rate = $cur === BASE_CUR ? 1.0 : ($rateIn > 0 ? $rateIn : (latest_rate($cur, $date) ?? $ir));
        if ($cur !== BASE_CUR && $rateIn > 0) q("INSERT INTO exchange_rates (currency,rate_date,rate) VALUES (?,?,?) ON DUPLICATE KEY UPDATE rate=VALUES(rate)", [$cur, $date, $rateIn]);
        $cashPkr = r2($native * $rate);
    } elseif ($acc['currency'] === BASE_CUR) {
        if ($amount > 0 && $recvNative <= 0) fail('Enter the PKR amount that arrived in the account.');
        $native = $cashPkr = r2($recvNative); $rate = 1.0;
    } else {
        if ($amount > 0 && $recvNative <= 0) fail("Enter the {$acc['currency']} amount that arrived in the account.");
        $rate = $rateIn > 0 ? $rateIn : (latest_rate($acc['currency'], $date) ?? 0.0);
        if ($rate <= 0) fail("Enter the exchange rate for {$acc['currency']}.");
        $native = r2($recvNative); $cashPkr = r2($native * $rate);
    }
    $whtPkr = r2($wht * $ir); $arPkr = r2($settle * $ir);
    if (abs($settle - $due) < 0.005) {
        $prior = 0.0;
        foreach (rows("SELECT amount,wht FROM payments WHERE invoice_id=? AND is_void=0", [$invId]) as $p) $prior += r2(((float)$p['amount'] + (float)$p['wht']) * $ir);
        $arPkr = r2(r2((float)$v['total'] * $ir) - $prior);
    }
    $tag = ['client' => $v['client_id'], 'project' => $v['project_id']];
    $pid = insert('payments', ['invoice_id' => $invId, 'client_id' => $v['client_id'], 'pay_date' => $date, 'amount' => $amount, 'wht' => $wht, 'account_id' => $acc['id'],
        'received_native' => $native, 'account_rate' => $rate, 'method' => $method, 'reference' => $ref, 'created_by' => user()['id'] ?? null]);
    $lines = [];
    if ($legacy) $lines[] = ['acc' => (int)$acc['id'], 'dr' => $cashPkr] + $tag; else $lines[] = cash_line($acc, $cashPkr, $native, $tag);
    $lines[] = ['acc' => acc_by_code('1160'), 'dr' => $whtPkr, 'cur' => $cur, 'native' => $wht, 'rate' => $ir] + $tag;
    $lines[] = ['acc' => acc_by_code('1100'), 'cr' => $arPkr, 'cur' => $cur, 'native' => -$settle, 'rate' => $ir] + $tag;
    $lines[] = ['acc' => acc_by_code('4900'), 'cr' => r2($cashPkr + $whtPkr - $arPkr)] + $tag;
    $eid = post_entry($date, "Payment for invoice {$v['number']}" . ($legacy ? ' (received before ERP)' : ''), 'payment', $pid, $lines);
    update('payments', ['entry_id' => $eid], $pid);
    $paid = r2((float)$v['paid'] + $settle);
    update('invoices', ['paid' => $paid, 'status' => $paid >= (float)$v['total'] - 0.005 ? 'paid' : 'partial'], $invId);
    audit('create', 'payment', $pid, null, ['invoice' => $v['number'], 'amount' => $amount, 'wht' => $wht, 'currency' => $cur, 'account' => $acc['name']]);
    return $pid;
}
/** Create missing monthly invoices for retainer projects (SEO, social media and other monthly work). */
/* The date k months after $start, keeping the same day of the month (or the month's last day when it is shorter). */
function cycle_date(string $start, int $k): string {
    $d = new DateTime($start); $day = (int)$d->format('j'); $d->modify('first day of this month'); if ($k) $d->modify("+$k month");
    return $d->format('Y-m-') . sprintf('%02d', min($day, (int)$d->format('t')));
}
/* Monthly projects: one invoice per month of service, counted from the exact billing start date.
   'advance' invoices on the day each month of service starts, 'arrears' on the day it completes. */
// A fixed-price project is owed its agreed amount without a separate invoicing step.
function project_due_ensure(int $pid, bool $strict = true, array $statuses = ['active', 'on_hold', 'done']): bool {
    $p = row("SELECT id, client_id, name, status, currency, agreed_amount, start_date, pay_due, billing FROM projects WHERE id=?", [$pid]);
    if (!$p || $p['billing'] !== 'fixed' || !$p['client_id'] || (float)$p['agreed_amount'] <= 0 || !in_array($p['status'], $statuses, true)) return false;
    if (val("SELECT COUNT(*) FROM invoices WHERE project_id=? AND status IN ('issued','partial','paid')", [$pid])) return false;
    $date = $p['start_date'] && $p['start_date'] <= today() ? $p['start_date'] : today(); $rate = latest_rate($p['currency'], $date);
    if (!$rate) { if ($strict) fail("Add an exchange rate for {$p['currency']} under Settings first."); return false; }
    invoice_create((int)$p['client_id'], $pid, $date, $p['pay_due'] && $p['pay_due'] >= $date ? $p['pay_due'] : null, $p['currency'], (float)$rate, [['description' => $p['name'], 'qty' => 1, 'unit_price' => (float)$p['agreed_amount']]], null, true);
    return true;
}
function fixed_due_sync(): int {
    $n = 0;
    foreach (rows("SELECT p.id FROM projects p WHERE p.billing='fixed' AND p.client_id IS NOT NULL AND p.agreed_amount>0 AND p.status IN ('active','on_hold')
        AND NOT EXISTS (SELECT 1 FROM invoices i WHERE i.project_id=p.id AND i.status IN ('issued','partial','paid'))") as $r) if (project_due_ensure((int)$r['id'], false)) $n++;
    return $n;
}
function retainers_sync(?int $pid = null): array {
    $made = 0; $skipped = []; $today = today(); $fmt = fn($x) => date('j M Y', strtotime($x));
    $ps = rows("SELECT * FROM projects WHERE billing='monthly' AND monthly_amount>0 AND bill_from IS NOT NULL AND client_id IS NOT NULL" . ($pid ? " AND id=" . (int)$pid : ''));
    foreach ($ps as $p) {
        $arr = ($p['bill_timing'] ?? 'advance') === 'arrears'; $endM = $p['bill_to'] ? substr($p['bill_to'], 0, 7) : null;
        $create = $p['status'] === 'active' || ($p['status'] === 'done' && $endM);
        $have = []; foreach (rows("SELECT id, period, issue_date, status, entry_id FROM invoices WHERE project_id=? AND period IS NOT NULL ORDER BY (status='void'), id", [$p['id']]) as $v) $have[$v['period']] ??= $v;
        $lastM = max(substr($today, 0, 7), $have ? max(array_keys($have)) : '');
        for ($k = 0; $k < 600; $k++) {
            $cs = cycle_date($p['bill_from'], $k); $ce = cycle_date($p['bill_from'], $k + 1); $date = $arr ? $ce : $cs; $m = substr($date, 0, 7);
            if ($m > $lastM) break;
            $desc = $p['name'] . ': ' . $fmt($cs) . ' to ' . $fmt($ce);
            if (isset($have[$m])) {
                $v = $have[$m];
                if ($v['status'] !== 'void' && $v['issue_date'] !== $date) {
                    q("UPDATE invoices SET issue_date=?, due_date=? WHERE id=?", [$date, due_from($date), $v['id']]);
                    if ($v['entry_id']) q("UPDATE journal_entries SET entry_date=? WHERE id=?", [$date, $v['entry_id']]);
                    if ((int)val("SELECT COUNT(*) FROM invoice_items WHERE invoice_id=?", [$v['id']]) === 1) q("UPDATE invoice_items SET description=? WHERE invoice_id=?", [mb_substr($desc, 0, 255), $v['id']]);
                }
                continue;
            }
            if (!$create || $date > $today || ($endM && $m > $endM)) continue;
            $rate = latest_rate($p['currency'], $date);
            if (!$rate) { $skipped[] = "{$p['name']}: add an exchange rate for {$p['currency']} first"; break; }
            invoice_create((int)$p['client_id'], (int)$p['id'], $date, null, $p['currency'], $rate, [['description' => $desc, 'qty' => 1, 'unit_price' => (float)$p['monthly_amount']]], null, true, $m);
            $made++;
        }
    }
    return ['created' => $made, 'skipped' => $skipped];
}

rd('invoices.list', function () {
    need('invoices'); $w = ['1=1']; $p = [];
    if ($s = s('status', 12)) { if ($s === 'open') $w[] = "i.status IN ('issued','partial')"; elseif ($s === 'overdue') $w[] = "i.status IN ('issued','partial') AND i.due_date < CURDATE() AND COALESCE(p.status,'') NOT IN ('on_hold','cancelled')"; else { $w[] = 'i.status=?'; $p[] = $s; } }
    if ($c = i('client_id')) { $w[] = 'i.client_id=?'; $p[] = $c; }
    if ($f = d('from')) { $w[] = 'i.issue_date>=?'; $p[] = $f; }
    if ($t = d('to')) { $w[] = 'i.issue_date<=?'; $p[] = $t; }
    return rows("SELECT i.*, c.name client, p.name project, p.status project_status FROM invoices i JOIN clients c ON c.id=i.client_id LEFT JOIN projects p ON p.id=i.project_id
        WHERE " . implode(' AND ', $w) . " ORDER BY i.issue_date DESC, i.id DESC LIMIT 1000", $p);
});
rd('invoices.get', function () {
    need('invoices'); $id = i('id', true);
    $v = row("SELECT i.*, c.name client, c.company, c.email client_email, c.country, p.name project, p.status project_status FROM invoices i JOIN clients c ON c.id=i.client_id LEFT JOIN projects p ON p.id=i.project_id WHERE i.id=?", [$id]);
    if (!$v) fail('Invoice not found.', 404);
    $co = []; foreach (['company_name', 'company_address', 'company_email', 'company_phone', 'company_ntn', 'invoice_footer', 'bank_details'] as $k) $co[$k] = setting($k, '');
    return ['invoice' => $v, 'items' => rows("SELECT * FROM invoice_items WHERE invoice_id=? ORDER BY id", [$id]),
        'payments' => rows("SELECT pm.*, a.name account, a.currency account_currency FROM payments pm JOIN gl_accounts a ON a.id=pm.account_id WHERE pm.invoice_id=? ORDER BY pm.pay_date, pm.id", [$id]), 'company' => $co];
});
wr('invoices.save', function () {
    need('invoices'); $id = i('id'); $date = d('issue_date') ?? today(); $cur = cur(); $rate = rate_in($cur, $date);
    $items = in('items'); if (!is_array($items)) fail('Add at least one line.');
    $due = d('due_date'); if ($due && $due < $date) fail('The due date is before the invoice date.');
    if ($id) {
        $old = row("SELECT * FROM invoices WHERE id=?", [$id]);
        if (!$old || $old['status'] !== 'draft') fail('Only a draft can be edited. Void the invoice and create a new one instead.');
        q("DELETE FROM invoice_items WHERE invoice_id=?", [$id]); q("DELETE FROM invoices WHERE id=?", [$id]);
        audit('delete', 'invoice', $id, ['number' => $old['number'], 'reason' => 'draft replaced']);
    }
    $nid = invoice_create(i('client_id', true), i('project_id'), $date, $due, $cur, $rate, $items, sn('notes', 2000), (bool)in('issue'));
    return ['id' => $nid];
});
wr('invoices.issue', function () { need('invoices'); invoice_issue(i('id', true)); return ['issued' => true]; });
wr('invoices.void', function () {
    need('invoices'); $v = row("SELECT * FROM invoices WHERE id=? FOR UPDATE", [i('id', true)]);
    if (!$v || $v['status'] === 'void') fail('Invoice not found.', 404);
    if ((int)val("SELECT COUNT(*) FROM payments WHERE invoice_id=? AND is_void=0", [$v['id']])) fail('Void the payments on this invoice first.');
    void_entry($v['entry_id'] ? (int)$v['entry_id'] : null);
    update('invoices', ['status' => 'void'], (int)$v['id']); audit('void', 'invoice', $v['id'], ['number' => $v['number'], 'total' => $v['total']], ['reason' => s('reason')]);
    return ['voided' => true];
});
wr('invoices.pay', function () {
    need('invoices');
    return ['id' => invoice_pay(i('invoice_id', true), d('pay_date') ?? today(), n('amount'), n('wht'), i('account_id', true), n('received_native'), n('fx_rate'), sn('method', 40), sn('reference', 120))];
});
wr('payments.void', function () {
    need('invoices'); $p = row("SELECT * FROM payments WHERE id=? FOR UPDATE", [i('id', true)]); if (!$p || $p['is_void']) fail('Payment not found.', 404);
    void_entry((int)$p['entry_id']); update('payments', ['is_void' => 1], (int)$p['id']);
    $v = row("SELECT * FROM invoices WHERE id=? FOR UPDATE", [$p['invoice_id']]);
    $paid = r2(max(0, (float)$v['paid'] - (float)$p['amount'] - (float)$p['wht']));
    update('invoices', ['paid' => $paid, 'status' => $paid > 0.004 ? 'partial' : 'issued'], (int)$v['id']);
    audit('void', 'payment', $p['id'], $p);
    return ['voided' => true];
});
wr('retainers.sync', function () { need('invoices'); fixed_due_sync(); return retainers_sync(); });
rd('payments.list', function () {
    need('revenue'); $from = d('from') ?? date('Y-01-01'); $to = d('to') ?? today();
    return ['payments' => rows("SELECT pm.*, i.number, i.currency, c.name client, a.name account FROM payments pm JOIN invoices i ON i.id=pm.invoice_id JOIN clients c ON c.id=pm.client_id
            JOIN gl_accounts a ON a.id=pm.account_id WHERE pm.pay_date BETWEEN ? AND ? ORDER BY pm.pay_date DESC, pm.id DESC LIMIT 1000", [$from, $to]),
        'incomes' => rows("SELECT n.*, a.name account, g.name income_account, c.name client FROM incomes n JOIN gl_accounts a ON a.id=n.account_id JOIN gl_accounts g ON g.id=n.income_account_id
            LEFT JOIN clients c ON c.id=n.client_id WHERE n.income_date BETWEEN ? AND ? ORDER BY n.income_date DESC, n.id DESC LIMIT 1000", [$from, $to])];
});

/* ================= direct income (no invoice) ================= */
wr('incomes.save', function () {
    need('revenue'); $date = d('income_date') ?? today(); $acc = cash_acc(i('account_id', true));
    $ia = gl((int)i('income_account_id', true)); if ($ia['type'] !== 'income' || $ia['subtype'] === 'fx') fail('Choose an income type.');
    $amt = n('amount', true); if ($amt <= 0) fail('Enter the amount.');
    $rate = rate_in($acc['currency'], $date); $pkr = r2($amt * $rate);
    $tag = ['client' => i('client_id'), 'project' => i('project_id')];
    $id = insert('incomes', ['income_date' => $date, 'title' => s('title', 160, true), 'income_account_id' => $ia['id'], 'account_id' => $acc['id'], 'amount' => $amt, 'currency' => $acc['currency'],
        'fx_rate' => $rate, 'amount_pkr' => $pkr, 'client_id' => $tag['client'], 'project_id' => $tag['project'], 'method' => sn('method', 40), 'notes' => sn('notes'), 'created_by' => user()['id']]);
    $eid = post_entry($date, 'Income: ' . s('title', 160), 'income', $id, [cash_line($acc, $pkr, $amt, $tag), ['acc' => (int)$ia['id'], 'cr' => $pkr] + $tag]);
    update('incomes', ['entry_id' => $eid], $id); audit('create', 'income', $id, null, ['title' => s('title', 160), 'amount' => $amt, 'currency' => $acc['currency']]);
    return ['id' => $id];
});
wr('incomes.void', function () {
    need('revenue'); $r = row("SELECT * FROM incomes WHERE id=?", [i('id', true)]); if (!$r || $r['is_void']) fail('Not found.', 404);
    void_entry((int)$r['entry_id']); update('incomes', ['is_void' => 1], (int)$r['id']); audit('void', 'income', $r['id'], $r);
    return ['voided' => true];
});

/* ================= expenses ================= */
function store_receipt(): array {
    $f = $_FILES['receipt'] ?? null;
    if (!$f || ($f['error'] ?? 4) === UPLOAD_ERR_NO_FILE) return [null, null];
    if ($f['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'])) fail('The receipt could not be uploaded.');
    if ($f['size'] > 5 * 1024 * 1024) fail('The receipt must be smaller than 5 MB.');
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
    $ext = ['application/pdf' => 'pdf', 'image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'][$mime] ?? null;
    if (!$ext) fail('Receipts must be a PDF, JPG, PNG or WebP file.');
    $dir = private_dir() . '/receipts'; if (!is_dir($dir) && !@mkdir($dir, 0700, true)) fail('Could not store the receipt.', 500);
    $name = bin2hex(random_bytes(16)) . '.' . $ext;
    if (!move_uploaded_file($f['tmp_name'], "$dir/$name")) fail('Could not store the receipt.', 500);
    @chmod("$dir/$name", 0600);
    return [$name, mb_substr(preg_replace('/[^\w.\- ]+/u', '_', (string)$f['name']), 0, 190)];
}
function expense_approve(int $id): void {
    $e = row("SELECT * FROM expenses WHERE id=? FOR UPDATE", [$id]);
    if (!$e || $e['status'] !== 'pending') fail('Only a pending expense can be approved.');
    $tag = ['vendor' => $e['vendor_id'], 'project' => $e['project_id'], 'client' => $e['client_id']];
    $eid = post_entry($e['expense_date'], 'Expense: ' . $e['title'], 'expense', $id, [
        ['acc' => (int)$e['category_id'], 'dr' => (float)$e['amount_pkr'], 'cur' => $e['currency'], 'native' => (float)$e['amount'], 'rate' => $e['fx_rate']] + $tag,
        ['acc' => acc_by_code('2000'), 'cr' => (float)$e['amount_pkr']] + $tag]);
    update('expenses', ['status' => 'approved', 'approved_by' => user()['id'], 'approved_at' => date('Y-m-d H:i:s'), 'entry_id' => $eid], $id);
    audit('approve', 'expense', $id, null, ['title' => $e['title'], 'amount_pkr' => $e['amount_pkr']]);
}
function expense_pay(int $id, string $date, float $pkr, int $accId): int {
    $e = row("SELECT * FROM expenses WHERE id=? FOR UPDATE", [$id]);
    if (!$e || !in_array($e['status'], ['approved', 'partial'], true)) fail('Only an approved expense can be paid.');
    $left = r2((float)$e['amount_pkr'] - (float)$e['paid_pkr']);
    if ($pkr <= 0) $pkr = $left;
    if ($pkr > $left + 0.005) fail('This is more than the unpaid amount (PKR ' . number_format($left, 2) . ').');
    $acc = cash_acc($accId);
    $native = cash_native($acc, $pkr, $e['currency'], (float)$e['fx_rate'] > 0 ? $pkr / (float)$e['fx_rate'] : $pkr);
    $tag = ['vendor' => $e['vendor_id'], 'project' => $e['project_id'], 'client' => $e['client_id']];
    $pid = insert('expense_payments', ['expense_id' => $id, 'pay_date' => $date, 'account_id' => $acc['id'], 'amount_pkr' => $pkr, 'native' => $native, 'created_by' => user()['id']]);
    $eid = post_entry($date, 'Paid: ' . $e['title'], 'expense_payment', $pid, [['acc' => acc_by_code('2000'), 'dr' => $pkr] + $tag, cash_line($acc, -$pkr, -$native, $tag)]);
    update('expense_payments', ['entry_id' => $eid], $pid);
    $paid = r2((float)$e['paid_pkr'] + $pkr);
    update('expenses', ['paid_pkr' => $paid, 'status' => $paid >= (float)$e['amount_pkr'] - 0.005 ? 'paid' : 'partial'], $id);
    audit('create', 'expense_payment', $pid, null, ['title' => $e['title'], 'amount_pkr' => $pkr, 'account' => $acc['name']]);
    return $pid;
}
rd('expenses.list', function () {
    need('expenses', 'expenses.submit'); $w = ['1=1']; $p = [];
    if (!can('expenses')) { $w[] = 'x.created_by=?'; $p[] = user()['id']; }
    if ($s = s('status', 12)) { if ($s === 'unpaid') $w[] = "x.status IN ('approved','partial')"; else { $w[] = 'x.status=?'; $p[] = $s; } }
    if ($c = i('category_id')) { $w[] = 'x.category_id=?'; $p[] = $c; }
    if ($f = d('from')) { $w[] = 'x.expense_date>=?'; $p[] = $f; }
    if ($t = d('to')) { $w[] = 'x.expense_date<=?'; $p[] = $t; }
    return rows("SELECT x.*, g.name category, v.name vendor, p.name project, c.name client, u.name created_by_name FROM expenses x JOIN gl_accounts g ON g.id=x.category_id
        LEFT JOIN vendors v ON v.id=x.vendor_id LEFT JOIN projects p ON p.id=x.project_id LEFT JOIN clients c ON c.id=x.client_id LEFT JOIN users u ON u.id=x.created_by
        WHERE " . implode(' AND ', $w) . " ORDER BY x.expense_date DESC, x.id DESC LIMIT 1000", $p);
});
wr('expenses.save', function () {
    need('expenses.submit'); $id = i('id'); $date = d('expense_date') ?? today(); $cat = category_acc(i('category_id', true));
    $cur = cur(); $amt = n('amount', true); if ($amt <= 0) fail('Enter the amount.');
    $rate = rate_in($cur, $date); $pid = i('project_id');
    if ($pid && !can('projects')) project_access($pid);
    $d = ['title' => s('title', 160, true), 'expense_date' => $date, 'category_id' => $cat['id'], 'amount' => $amt, 'currency' => $cur, 'fx_rate' => $rate, 'amount_pkr' => r2($amt * $rate),
        'paid_by' => sn('paid_by', 120), 'method' => sn('method', 40), 'vendor_id' => can('vendors') ? i('vendor_id') : null, 'project_id' => $pid, 'client_id' => can('clients') ? i('client_id') : null,
        'description' => sn('description', 2000), 'recurring' => in('recurring') ? 1 : 0, 'due_date' => d('due_date')];
    [$file, $fname] = store_receipt();
    if ($file) { $d['receipt_file'] = $file; $d['receipt_name'] = $fname; }
    if ($id) {
        $old = row("SELECT * FROM expenses WHERE id=?", [$id]);
        if (!$old || $old['status'] !== 'pending') fail('Only a pending expense can be edited.');
        if (!can('expenses') && (int)$old['created_by'] !== (int)user()['id']) fail('You do not have permission to do this.', 403);
        update('expenses', $d, $id); audit('update', 'expense', $id, array_intersect_key($old, $d), $d);
    } else { $d['created_by'] = user()['id']; $id = insert('expenses', $d); audit('create', 'expense', $id, null, $d); }
    if (can('expenses.approve') && in('approve')) {
        expense_approve($id);
        if ($a = i('pay_account_id')) expense_pay($id, $date, 0, $a);
    }
    return ['id' => $id];
});
wr('expenses.approve', function () { need('expenses.approve'); expense_approve(i('id', true)); return ['approved' => true]; });
wr('expenses.reject', function () {
    need('expenses.approve'); $e = row("SELECT * FROM expenses WHERE id=?", [i('id', true)]);
    if (!$e || $e['status'] !== 'pending') fail('Only a pending expense can be rejected.');
    update('expenses', ['status' => 'rejected', 'reject_reason' => s('reason', 255, true), 'approved_by' => user()['id'], 'approved_at' => date('Y-m-d H:i:s')], (int)$e['id']);
    audit('reject', 'expense', $e['id'], null, ['reason' => s('reason')]);
    return ['rejected' => true];
});
wr('expenses.pay', function () { need('expenses.approve'); return ['id' => expense_pay(i('id', true), d('pay_date') ?? today(), n('amount'), i('account_id', true))]; });
wr('expenses.void', function () {
    $e = row("SELECT * FROM expenses WHERE id=? FOR UPDATE", [i('id', true)]); if (!$e || $e['status'] === 'void') fail('Expense not found.', 404);
    if ($e['status'] === 'pending' && (int)$e['created_by'] === (int)(user()['id'] ?? 0)) need('expenses.submit'); else need('expenses.approve');
    foreach (rows("SELECT * FROM expense_payments WHERE expense_id=? AND is_void=0", [$e['id']]) as $p) { void_entry((int)$p['entry_id']); update('expense_payments', ['is_void' => 1], (int)$p['id']); }
    void_entry($e['entry_id'] ? (int)$e['entry_id'] : null);
    update('expenses', ['status' => 'void', 'paid_pkr' => 0], (int)$e['id']); audit('void', 'expense', $e['id'], ['title' => $e['title'], 'amount_pkr' => $e['amount_pkr'], 'status' => $e['status']]);
    return ['voided' => true];
});
rd('expenses.file', function () {
    need('expenses', 'expenses.submit'); $e = row("SELECT * FROM expenses WHERE id=?", [i('id', true)]);
    if (!$e || !$e['receipt_file']) fail('No receipt.', 404);
    if (!can('expenses') && (int)$e['created_by'] !== (int)user()['id']) fail('You do not have permission to do this.', 403);
    $path = private_dir() . '/receipts/' . basename($e['receipt_file']); if (!is_file($path)) fail('Receipt file is missing.', 404);
    $ext = pathinfo($path, PATHINFO_EXTENSION);
    header('Content-Type: ' . (['pdf' => 'application/pdf', 'jpg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp'][$ext] ?? 'application/octet-stream'));
    header('Content-Disposition: inline; filename="receipt-' . (int)$e['id'] . '.' . $ext . '"'); header('Content-Length: ' . filesize($path));
    readfile($path); exit;
});

/* ================= recurring payments and subscriptions ================= */
rd('subscriptions.list', function () {
    need('subscriptions');
    return rows("SELECT s.*, g.name category, v.name vendor, a.name pay_account, DATEDIFF(s.next_due, CURDATE()) days_left FROM subscriptions s JOIN gl_accounts g ON g.id=s.category_id
        LEFT JOIN vendors v ON v.id=s.vendor_id LEFT JOIN gl_accounts a ON a.id=s.pay_account_id ORDER BY s.active DESC, s.next_due");
});
wr('subscriptions.save', function () {
    need('subscriptions'); $amt = n('amount', true); if ($amt <= 0) fail('Enter the amount.');
    return ['id' => save_row('subscriptions', ['name' => s('name', 160, true), 'vendor_id' => i('vendor_id'), 'category_id' => category_acc(i('category_id', true))['id'], 'amount' => $amt, 'currency' => cur(),
        'cycle' => opt('cycle', ['weekly', 'monthly', 'quarterly', 'yearly'], 'monthly'), 'next_due' => d('next_due', true), 'pay_account_id' => i('pay_account_id'), 'notes' => sn('notes'), 'active' => in('active', 1) ? 1 : 0], 'subscription')];
});
wr('subscriptions.pay', function () {
    need('subscriptions'); $s = row("SELECT * FROM subscriptions WHERE id=? FOR UPDATE", [i('id', true)]); if (!$s || !$s['active']) fail('Subscription not found.', 404);
    $date = d('pay_date') ?? today(); $amt = n('amount') > 0 ? n('amount') : (float)$s['amount']; $rate = rate_in($s['currency'], $date);
    $eid = insert('expenses', ['title' => $s['name'] . ' (' . date('M Y', strtotime($s['next_due'])) . ')', 'expense_date' => $date, 'category_id' => $s['category_id'], 'amount' => $amt, 'currency' => $s['currency'],
        'fx_rate' => $rate, 'amount_pkr' => r2($amt * $rate), 'vendor_id' => $s['vendor_id'], 'recurring' => 1, 'subscription_id' => $s['id'], 'created_by' => user()['id']]);
    audit('create', 'expense', $eid, null, ['subscription' => $s['name'], 'amount' => $amt, 'currency' => $s['currency']]);
    expense_approve($eid); expense_pay($eid, $date, 0, i('account_id', true));
    $step = ['weekly' => '+1 week', 'monthly' => '+1 month', 'quarterly' => '+3 months', 'yearly' => '+1 year'][$s['cycle']];
    update('subscriptions', ['next_due' => date('Y-m-d', strtotime($s['next_due'] . ' ' . $step))], (int)$s['id']);
    return ['expense_id' => $eid];
});

/* ================= salary advances and payroll ================= */
function advance_due(int $emp): float { return (float)val("SELECT COALESCE(SUM(amount-recovered),0) FROM salary_advances WHERE employee_id=? AND is_void=0", [$emp]); }
rd('advances.list', function () {
    need('payroll');
    return rows("SELECT a.*, e.name employee, g.name account FROM salary_advances a JOIN employees e ON e.id=a.employee_id JOIN gl_accounts g ON g.id=a.account_id ORDER BY a.adv_date DESC, a.id DESC LIMIT 500");
});
wr('advances.save', function () {
    need('payroll'); $emp = i('employee_id', true); $e = row("SELECT * FROM employees WHERE id=?", [$emp]); if (!$e) fail('Employee not found.', 404);
    $amt = n('amount', true); if ($amt <= 0) fail('Enter the advance amount.');
    $acc = cash_acc(i('account_id', true)); $date = d('adv_date') ?? today(); $native = cash_native($acc, $amt);
    $id = insert('salary_advances', ['employee_id' => $emp, 'adv_date' => $date, 'amount' => $amt, 'account_id' => $acc['id'], 'note' => sn('note'), 'created_by' => user()['id']]);
    $eid = post_entry($date, "Salary advance: {$e['name']}", 'advance', $id, [['acc' => acc_by_code('1150'), 'dr' => $amt, 'employee' => $emp], cash_line($acc, -$amt, -$native, ['employee' => $emp])]);
    update('salary_advances', ['entry_id' => $eid], $id); audit('create', 'advance', $id, null, ['employee' => $e['name'], 'amount' => $amt]);
    return ['id' => $id];
});
wr('advances.void', function () {
    need('payroll'); $a = row("SELECT * FROM salary_advances WHERE id=? FOR UPDATE", [i('id', true)]); if (!$a || $a['is_void']) fail('Advance not found.', 404);
    if ((float)$a['recovered'] > 0.004) fail('Part of this advance was already recovered through payroll, so it cannot be voided.');
    void_entry((int)$a['entry_id']); update('salary_advances', ['is_void' => 1], (int)$a['id']); audit('void', 'advance', $a['id'], $a);
    return ['voided' => true];
});
function slip_net(array $s): float { return r2((float)$s['basic'] + (float)$s['bonus'] + (float)$s['overtime'] - (float)$s['deduction'] - (float)$s['tax'] - (float)$s['advance_recovery']); }
rd('payroll.runs', function () {
    need('payroll');
    return rows("SELECT r.*, COUNT(s.id) slips, COALESCE(SUM(s.basic+s.bonus+s.overtime-s.deduction),0) gross, COALESCE(SUM(s.net),0) net, COALESCE(SUM(s.paid),0) paid
        FROM payroll_runs r LEFT JOIN payslips s ON s.run_id=r.id GROUP BY r.id ORDER BY r.period DESC");
});
wr('payroll.create', function () {
    need('payroll'); $p = period(); if (val("SELECT id FROM payroll_runs WHERE period=?", [$p])) fail('Payroll for this month already exists.');
    [$from, $to] = month_bounds($p);
    $emps = rows("SELECT * FROM employees WHERE status IN ('active','on_leave') AND (join_date IS NULL OR join_date<=?) AND (end_date IS NULL OR end_date>=?) ORDER BY name", [$to, $from]);
    if (!$emps) fail('There are no active employees for this month.');
    $run = insert('payroll_runs', ['period' => $p, 'created_by' => user()['id']]);
    $att = [];
    foreach (rows("SELECT employee_id, status, COUNT(*) c FROM attendance WHERE att_date BETWEEN ? AND ? GROUP BY employee_id, status", [$from, $to]) as $a) $att[$a['employee_id']][$a['status']] = (float)$a['c'];
    foreach ($emps as $e) {
        $a = $att[$e['id']] ?? []; $basic = (float)$e['salary']; $rec = min(advance_due((int)$e['id']), $basic);
        insert('payslips', ['run_id' => $run, 'employee_id' => $e['id'], 'basic' => $basic, 'advance_recovery' => $rec, 'net' => r2($basic - $rec),
            'days_present' => ($a['present'] ?? 0) + ($a['late'] ?? 0) + 0.5 * ($a['half'] ?? 0), 'days_absent' => ($a['absent'] ?? 0) + 0.5 * ($a['half'] ?? 0), 'days_leave' => $a['leave'] ?? 0]);
    }
    audit('create', 'payroll_run', $run, null, ['period' => $p, 'employees' => count($emps)]);
    return ['id' => $run];
});
rd('payroll.get', function () {
    need('payroll'); $id = i('id', true); $r = row("SELECT * FROM payroll_runs WHERE id=?", [$id]); if (!$r) fail('Payroll not found.', 404);
    return ['run' => $r, 'slips' => rows("SELECT s.*, e.name employee, e.designation, COALESCE((SELECT SUM(amount-recovered) FROM salary_advances a WHERE a.employee_id=s.employee_id AND a.is_void=0),0) advance_due
        FROM payslips s JOIN employees e ON e.id=s.employee_id WHERE s.run_id=? ORDER BY e.name", [$id])];
});
wr('payroll.slip_save', function () {
    need('payroll'); $s = row("SELECT s.*, r.status FROM payslips s JOIN payroll_runs r ON r.id=s.run_id WHERE s.id=? FOR UPDATE", [i('id', true)]);
    if (!$s || $s['status'] !== 'draft') fail('Only a draft payroll can be edited.');
    $d = ['basic' => n('basic'), 'bonus' => n('bonus'), 'overtime' => n('overtime'), 'deduction' => n('deduction'), 'tax' => n('tax'), 'advance_recovery' => n('advance_recovery'), 'notes' => sn('notes')];
    if ($d['advance_recovery'] > advance_due((int)$s['employee_id']) + 0.004) fail('Advance recovery is more than the advance this employee still owes.');
    $d['net'] = slip_net($d);
    if ($d['net'] < 0) fail('Net pay cannot be negative. Reduce the deductions or the advance recovery.');
    update('payslips', $d, (int)$s['id']); audit('update', 'payslip', $s['id'], array_intersect_key($s, $d), $d);
    return ['net' => $d['net']];
});
wr('payroll.finalize', function () {
    need('payroll'); $r = row("SELECT * FROM payroll_runs WHERE id=? FOR UPDATE", [i('id', true)]);
    if (!$r || $r['status'] !== 'draft') fail('This payroll is already finalized.');
    [, $to] = month_bounds($r['period']); $date = min($to, today()); $lines = [];
    foreach (rows("SELECT s.*, e.name FROM payslips s JOIN employees e ON e.id=s.employee_id WHERE s.run_id=?", [$r['id']]) as $s) {
        $emp = (int)$s['employee_id']; $rec = (float)$s['advance_recovery'];
        if ($rec > advance_due($emp) + 0.004) fail("Advance recovery for {$s['name']} is more than the advance still owed.");
        $gross = r2((float)$s['basic'] + (float)$s['bonus'] + (float)$s['overtime'] - (float)$s['deduction']);
        $net = slip_net($s); if ($net < 0 || $gross < 0) fail("Net pay for {$s['name']} is negative.");
        $lines[] = ['acc' => acc_by_code('5000'), 'dr' => $gross, 'employee' => $emp];
        $lines[] = ['acc' => acc_by_code('2150'), 'cr' => (float)$s['tax'], 'employee' => $emp];
        $lines[] = ['acc' => acc_by_code('1150'), 'cr' => $rec, 'employee' => $emp];
        $lines[] = ['acc' => acc_by_code('2100'), 'cr' => $net, 'employee' => $emp];
        update('payslips', ['net' => $net], (int)$s['id']);
        foreach (rows("SELECT * FROM salary_advances WHERE employee_id=? AND is_void=0 AND amount>recovered ORDER BY adv_date, id FOR UPDATE", [$emp]) as $a) {
            if ($rec <= 0.004) break;
            $take = min($rec, r2((float)$a['amount'] - (float)$a['recovered'])); $rec = r2($rec - $take);
            q("UPDATE salary_advances SET recovered=recovered+? WHERE id=?", [$take, $a['id']]);
        }
    }
    $eid = post_entry($date, 'Payroll ' . date('F Y', strtotime($r['period'] . '-01')), 'payroll', (int)$r['id'], $lines);
    update('payroll_runs', ['status' => 'finalized', 'entry_id' => $eid, 'finalized_at' => date('Y-m-d H:i:s')], (int)$r['id']);
    audit('finalize', 'payroll_run', $r['id'], null, ['period' => $r['period']]);
    return ['finalized' => true];
});
wr('payroll.unfinalize', function () {
    need('payroll'); $r = row("SELECT * FROM payroll_runs WHERE id=? FOR UPDATE", [i('id', true)]);
    if (!$r || $r['status'] !== 'finalized') fail('This payroll is not finalized.');
    if ((float)val("SELECT COALESCE(SUM(paid),0) FROM payslips WHERE run_id=?", [$r['id']]) > 0.004) fail('Salaries were already paid from this payroll. Void those payments first.');
    foreach (rows("SELECT * FROM payslips WHERE run_id=?", [$r['id']]) as $s) {
        $rec = (float)$s['advance_recovery'];
        foreach (rows("SELECT * FROM salary_advances WHERE employee_id=? AND is_void=0 AND recovered>0 ORDER BY adv_date DESC, id DESC FOR UPDATE", [$s['employee_id']]) as $a) {
            if ($rec <= 0.004) break;
            $take = min($rec, (float)$a['recovered']); $rec = r2($rec - $take);
            q("UPDATE salary_advances SET recovered=recovered-? WHERE id=?", [$take, $a['id']]);
        }
    }
    void_entry((int)$r['entry_id']); update('payroll_runs', ['status' => 'draft', 'entry_id' => null, 'finalized_at' => null], (int)$r['id']);
    audit('unfinalize', 'payroll_run', $r['id'], null, ['period' => $r['period']]);
    return ['draft' => true];
});
wr('payroll.delete', function () {
    need('payroll'); $r = row("SELECT * FROM payroll_runs WHERE id=?", [i('id', true)]);
    if (!$r || $r['status'] !== 'draft') fail('Only a draft payroll can be deleted.');
    q("DELETE FROM payslips WHERE run_id=?", [$r['id']]); q("DELETE FROM payroll_runs WHERE id=?", [$r['id']]); audit('delete', 'payroll_run', $r['id'], $r);
    return ['deleted' => true];
});
function slip_pay(int $slipId, float $amt, int $accId, string $date): void {
    $s = row("SELECT s.*, r.status, r.period, e.name FROM payslips s JOIN payroll_runs r ON r.id=s.run_id JOIN employees e ON e.id=s.employee_id WHERE s.id=? FOR UPDATE", [$slipId]);
    if (!$s || $s['status'] !== 'finalized') fail('Finalize the payroll before paying salaries.');
    $left = r2((float)$s['net'] - (float)$s['paid']); if ($amt <= 0) $amt = $left;
    if ($left <= 0.004) return;
    if ($amt > $left + 0.005) fail("This is more than the unpaid salary for {$s['name']}.");
    $acc = cash_acc($accId); $native = cash_native($acc, $amt); $emp = (int)$s['employee_id'];
    $pid = insert('payslip_payments', ['payslip_id' => $slipId, 'pay_date' => $date, 'account_id' => $acc['id'], 'amount' => $amt, 'native' => $native, 'created_by' => user()['id']]);
    $eid = post_entry($date, "Salary {$s['period']}: {$s['name']}", 'salary_payment', $pid, [['acc' => acc_by_code('2100'), 'dr' => $amt, 'employee' => $emp], cash_line($acc, -$amt, -$native, ['employee' => $emp])]);
    update('payslip_payments', ['entry_id' => $eid], $pid); q("UPDATE payslips SET paid=paid+? WHERE id=?", [$amt, $slipId]);
    audit('create', 'salary_payment', $pid, null, ['employee' => $s['name'], 'period' => $s['period'], 'amount' => $amt]);
}
wr('payroll.pay', function () { need('payroll'); slip_pay(i('slip_id', true), n('amount'), i('account_id', true), d('pay_date') ?? today()); return ['paid' => true]; });
wr('payroll.pay_all', function () {
    need('payroll'); $acc = i('account_id', true); $date = d('pay_date') ?? today(); $c = 0;
    foreach (rows("SELECT id FROM payslips WHERE run_id=? AND net>paid", [i('run_id', true)]) as $s) { slip_pay((int)$s['id'], 0, $acc, $date); $c++; }
    return ['paid' => $c];
});
wr('payroll.pay_void', function () {
    need('payroll'); $p = row("SELECT * FROM payslip_payments WHERE id=? FOR UPDATE", [i('id', true)]); if (!$p || $p['is_void']) fail('Payment not found.', 404);
    void_entry((int)$p['entry_id']); update('payslip_payments', ['is_void' => 1], (int)$p['id']); q("UPDATE payslips SET paid=GREATEST(0,paid-?) WHERE id=?", [$p['amount'], $p['payslip_id']]);
    audit('void', 'salary_payment', $p['id'], $p);
    return ['voided' => true];
});
rd('payroll.slip', function () {
    $s = row("SELECT s.*, r.period, r.status run_status, e.name, e.emp_code, e.designation, e.department, e.join_date, e.payment_details FROM payslips s JOIN payroll_runs r ON r.id=s.run_id JOIN employees e ON e.id=s.employee_id WHERE s.id=?", [i('id', true)]);
    if (!$s) fail('Salary slip not found.', 404);
    $u = user(); if (!$u) fail('Please sign in.', 401);
    if (!can('payroll') && !((int)$u['employee_id'] === (int)$s['employee_id'] && $s['run_status'] === 'finalized')) fail('You do not have permission to do this.', 403);
    $co = []; foreach (['company_name', 'company_address', 'company_email', 'company_phone'] as $k) $co[$k] = setting($k, '');
    return ['slip' => $s, 'company' => $co, 'payments' => rows("SELECT p.*, a.name account FROM payslip_payments p JOIN gl_accounts a ON a.id=p.account_id WHERE p.payslip_id=? AND p.is_void=0 ORDER BY p.pay_date", [$s['id']])];
});

/* ================= import of existing clients and projects ================= */
wr('import.run', function () {
    need('settings'); $rws = in('rows'); if (!is_array($rws) || !$rws) fail('There is nothing to import.');
    if (count($rws) > 500) fail('Import at most 500 rows at a time.');
    $defDate = d('default_date', true); $rates = is_array(in('rates')) ? in('rates') : [];
    $eq = acc_by_code('3100'); $out = ['clients' => 0, 'projects' => 0, 'invoices' => 0, 'payments' => 0, 'skipped' => []];
    $curs = currencies();
    foreach ($rws as $n => $r) {
        $line = $n + 1; $g = fn($k) => trim((string)($r[$k] ?? ''));
        $cname = $g('client') ?: 'Unknown client'; $pname = $g('project'); if ($pname === '') { $out['skipped'][] = "Row $line: no project name"; continue; }
        $cur = strtoupper($g('currency') ?: BASE_CUR); if (!in_array($cur, $curs, true)) { $out['skipped'][] = "Row $line: unknown currency $cur"; continue; }
        $amount = (float)str_replace(',', '', $g('amount')); $billing = $g('billing') === 'monthly' ? 'monthly' : 'fixed';
        $date = preg_match('/^\d{4}-\d{2}-\d{2}$/', $g('date')) ? $g('date') : $defDate;
        $status = in_array($g('status'), ['lead', 'active', 'on_hold', 'done', 'cancelled'], true) ? $g('status') : 'active';
        $rate = 1.0;
        if ($cur !== BASE_CUR) {
            $rate = (float)($rates[$cur] ?? 0);
            if ($rate <= 0 && $amount > 0 && $status !== 'lead') { $out['skipped'][] = "Row $line: no exchange rate given for $cur"; continue; }
            if ($rate > 0) q("INSERT INTO exchange_rates (currency,rate_date,rate) VALUES (?,?,?) ON DUPLICATE KEY UPDATE rate=rate", [$cur, $billing === 'monthly' && $g('bill_from') ? $g('bill_from') . '-01' : $date, $rate]);
        }
        $cid = val("SELECT id FROM clients WHERE LOWER(name)=LOWER(?)", [$cname]);
        if (!$cid) { $cid = insert('clients', ['name' => mb_substr($cname, 0, 120), 'currency' => $cur]); $out['clients']++; }
        if (val("SELECT id FROM projects WHERE client_id=? AND LOWER(name)=LOWER(?)", [$cid, $pname])) { $out['skipped'][] = "Row $line: $cname / $pname already exists"; continue; }
        $from = preg_match('/^\d{4}-\d{2}$/', $g('bill_from')) ? $g('bill_from') . '-01' : (preg_match('/^\d{4}-\d{2}-\d{2}$/', $g('bill_from')) ? $g('bill_from') : null); $to = preg_match('/^\d{4}-\d{2}$/', $g('bill_to')) ? $g('bill_to') . '-01' : null;
        if ($billing === 'monthly' && !$from) { $out['skipped'][] = "Row $line: monthly project needs a start month"; continue; }
        if ($billing === 'monthly' && !$to && $status === 'done') { $status = 'active'; $out['skipped'][] = "Row $line: $pname is monthly with no last month, so it was imported as ongoing. Set a last month on the project if it has ended."; }
        $pid = insert('projects', ['client_id' => $cid, 'name' => mb_substr($pname, 0, 160), 'service' => mb_substr($g('service'), 0, 120) ?: null, 'status' => $status, 'currency' => $cur,
            'agreed_amount' => $billing === 'fixed' ? $amount : 0, 'billing' => $billing, 'monthly_amount' => $billing === 'monthly' ? $amount : 0, 'bill_from' => $billing === 'monthly' ? $from : null,
            'bill_to' => $billing === 'monthly' ? $to : null, 'bill_timing' => $g('timing') === 'arrears' ? 'arrears' : 'advance', 'lead_by' => mb_substr($g('lead'), 0, 120) ?: null, 'notes' => mb_substr($g('remarks'), 0, 2000) ?: null, 'start_date' => $date]);
        $out['projects']++;
        if ($amount <= 0 || $status === 'lead' || $status === 'cancelled') continue;
        $pay = strtolower($g('payment')); $recv = (float)str_replace(',', '', $g('received')); $invs = [];
        if ($billing === 'monthly') {
            $res = retainers_sync($pid); $out['invoices'] += $res['created'];
            $invs = array_column(rows("SELECT id FROM invoices WHERE project_id=? ORDER BY issue_date LIMIT 1", [$pid]), 'id');
        } else {
            $invs[] = invoice_create((int)$cid, $pid, $date, $date, $cur, $rate, [['description' => $pname, 'qty' => 1, 'unit_price' => $amount]], 'Imported from previous records', true);
            $out['invoices']++;
        }
        foreach ($invs as $iid) {
            $v = row("SELECT * FROM invoices WHERE id=?", [$iid]); $amt = $pay === 'received' ? (float)$v['total'] : min($recv, (float)$v['total']);
            if ($amt > 0) { invoice_pay((int)$iid, $v['issue_date'], $amt, 0, $eq, 0, 0, 'Before ERP', null, true); $out['payments']++; }
        }
    }
    audit('import', 'projects', null, null, array_diff_key($out, ['skipped' => 1]));
    return $out;
});

/* Import employees with their salary history and salaries already paid before this system started. */
wr('import.staff', function () {
    need('settings'); $rws = in('rows'); if (!is_array($rws) || !$rws) fail('There is nothing to import.');
    if (count($rws) > 200) fail('Import at most 200 employees at a time.');
    $isDate = fn($v) => is_string($v) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $v) && strtotime($v) !== false;
    $out = ['employees' => 0, 'slips' => 0, 'paid' => 0, 'unpaid' => 0, 'skipped' => []]; $byPeriod = []; $uid = user()['id'];
    foreach ($rws as $n => $r) {
        $line = $n + 1; $name = trim((string)($r['name'] ?? '')); if ($name === '') { $out['skipped'][] = "Row $line: no name"; continue; }
        if (val("SELECT id FROM employees WHERE LOWER(name)=LOWER(?)", [$name])) { $out['skipped'][] = "Row $line: $name already exists"; continue; }
        $salary = r2((float)($r['salary'] ?? 0)); $start = r2((float)($r['start_salary'] ?? 0)) ?: $salary;
        $join = $isDate($r['join_date'] ?? null) ? $r['join_date'] : null; $raise = $isDate($r['raise_date'] ?? null) ? $r['raise_date'] : null;
        if ($salary <= 0) { $out['skipped'][] = "Row $line: $name has no salary"; continue; }
        $eid = insert('employees', ['name' => mb_substr($name, 0, 120), 'department' => mb_substr(trim((string)($r['department'] ?? '')), 0, 80) ?: null,
            'designation' => mb_substr(trim((string)($r['designation'] ?? '')), 0, 120) ?: null, 'join_date' => $join, 'salary' => $salary, 'status' => 'active']);
        insert('salary_history', ['employee_id' => $eid, 'effective_date' => $join ?? today(), 'old_salary' => 0, 'new_salary' => $start, 'changed_by' => $uid]);
        if (abs($start - $salary) > 0.004) insert('salary_history', ['employee_id' => $eid, 'effective_date' => $raise ?? today(), 'old_salary' => $start, 'new_salary' => $salary, 'changed_by' => $uid]);
        $out['employees']++;
        foreach ((is_array($r['slips'] ?? null) ? $r['slips'] : []) as $s) {
            $p = (string)($s['period'] ?? ''); $amt = r2((float)($s['amount'] ?? 0));
            if (!preg_match('/^\d{4}-(0[1-9]|1[0-2])$/', $p) || $amt <= 0 || $p > date('Y-m')) { $out['skipped'][] = "$name: salary line \"$p\" was not understood"; continue; }
            $byPeriod[$p][] = ['emp' => $eid, 'name' => $name, 'amount' => $amt, 'pay_date' => $isDate($s['pay_date'] ?? null) ? $s['pay_date'] : null];
        }
    }
    ksort($byPeriod); $eq = acc_by_code('3100');
    foreach ($byPeriod as $p => $slips) {
        $label = date('F Y', strtotime("$p-01"));
        if (val("SELECT id FROM payroll_runs WHERE period=?", [$p])) { $out['skipped'][] = "Payroll for $label already exists, so its old salaries were not added. Add them in that payroll instead."; continue; }
        [, $to] = month_bounds($p); $date = min($to, today()); $run = insert('payroll_runs', ['period' => $p, 'created_by' => $uid]); $lines = []; $made = [];
        foreach ($slips as $s) {
            if (isset($made[$s['emp']])) { $out['skipped'][] = "{$s['name']}: more than one salary line for $label, only the first was used"; continue; }
            $made[$s['emp']] = insert('payslips', ['run_id' => $run, 'employee_id' => $s['emp'], 'basic' => $s['amount'], 'net' => $s['amount'], 'notes' => 'Imported from previous records']);
            $lines[] = ['acc' => acc_by_code('5000'), 'dr' => $s['amount'], 'employee' => $s['emp']];
            $lines[] = ['acc' => acc_by_code('2100'), 'cr' => $s['amount'], 'employee' => $s['emp']];
            $out['slips']++;
        }
        $entry = post_entry($date, "Payroll $label", 'payroll', $run, $lines);
        update('payroll_runs', ['status' => 'finalized', 'entry_id' => $entry, 'finalized_at' => date('Y-m-d H:i:s')], $run);
        foreach ($slips as $s) {
            $sid = $made[$s['emp']] ?? null; if (!$sid) continue;
            if (!$s['pay_date']) { $out['unpaid']++; continue; }
            if ((float)val("SELECT paid FROM payslips WHERE id=?", [$sid]) > 0) continue;
            $pid = insert('payslip_payments', ['payslip_id' => $sid, 'pay_date' => $s['pay_date'], 'account_id' => $eq, 'amount' => $s['amount'], 'native' => $s['amount'], 'created_by' => $uid]);
            $pe = post_entry($s['pay_date'], "Salary $p: {$s['name']} (paid before this system)", 'salary_payment', $pid,
                [['acc' => acc_by_code('2100'), 'dr' => $s['amount'], 'employee' => $s['emp']], ['acc' => $eq, 'cr' => $s['amount'], 'employee' => $s['emp']]]);
            update('payslip_payments', ['entry_id' => $pe], $pid); q("UPDATE payslips SET paid=? WHERE id=?", [$s['amount'], $sid]); $out['paid']++;
        }
    }
    audit('import', 'employees', null, null, array_diff_key($out, ['skipped' => 1]));
    return $out;
});

/* Payments due: who still owes money, per client and project, without dealing with individual invoices. */
rd('due.list', function () {
    need('invoices');
    return rows("SELECT c.id client_id, c.name client, p.id project_id, p.name project, p.status project_status, p.billing, i.currency,
            SUM(i.total) total, SUM(i.paid) paid, SUM(i.total-i.paid) balance, ROUND(SUM((i.total-i.paid)*i.fx_rate),2) balance_pkr,
            MIN(CASE WHEN i.status<>'paid' THEN i.due_date END) next_due, MAX(CASE WHEN i.status<>'paid' THEN i.due_date END) last_due, SUM(i.status<>'paid') open_count
        FROM invoices i JOIN clients c ON c.id=i.client_id LEFT JOIN projects p ON p.id=i.project_id
        WHERE i.status IN ('issued','partial','paid') GROUP BY c.id, c.name, p.id, p.name, p.status, p.billing, i.currency HAVING SUM(i.total-i.paid) > 0.004 ORDER BY next_due, client");
});
wr('due.receive', function () {
    need('invoices'); $cid = i('client_id', true); $pid = i('project_id'); $cur = cur(); $date = d('pay_date') ?? today();
    $amount = n('amount'); $wht = n('wht'); $settle = r2($amount + $wht); if ($amount < 0 || $wht < 0 || $settle <= 0) fail('Enter the amount received.');
    if ($pid) project_due_ensure($pid);
    $open = rows("SELECT id, total-paid due FROM invoices WHERE client_id=? AND project_id <=> ? AND currency=? AND status IN ('issued','partial') ORDER BY due_date, id FOR UPDATE", [$cid, $pid, $cur]);
    $due = r2(array_sum(array_map(fn($v) => (float)$v['due'], $open)));
    if (!$open) fail('Nothing is pending here.');
    if ($settle > $due + 0.005) fail("This is more than the amount still pending ($cur " . number_format($due, 2) . ').');
    $acc = i('account_id', true); $native = n('received_native'); $rate = n('fx_rate'); $method = sn('method', 40); $ref = sn('reference', 120);
    $left = $settle; $aLeft = $amount; $wLeft = $wht; $nLeft = $native; $n = 0;
    foreach ($open as $v) {
        if ($left <= 0.004) break;
        $share = min($left, r2((float)$v['due'])); $last = $share >= $left - 0.004; $f = $share / $settle;
        $w = $last ? $wLeft : min($wLeft, r2($wht * $f)); $a = $last ? $aLeft : r2($share - $w); $nat = $last ? $nLeft : r2($native * $f);
        invoice_pay((int)$v['id'], $date, $a, $w, $acc, $nat, $rate, $method, $ref);
        $left = r2($left - $share); $aLeft = r2($aLeft - $a); $wLeft = r2($wLeft - $w); $nLeft = r2($nLeft - $nat); $n++;
    }
    return ['applied' => $n, 'remaining' => r2($due - $settle)];
});
