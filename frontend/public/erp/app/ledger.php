<?php
declare(strict_types=1);
/**
 * Double-entry ledger. Every money movement in the system posts a balanced
 * journal entry in PKR (the base currency) and keeps the original currency
 * amount on each line. Nothing is ever deleted: a void posts a reversing entry.
 */
defined('ERP') or exit;

function acc_by_code(string $code): int {
    static $c = [];
    return $c[$code] ??= (int)(val("SELECT id FROM gl_accounts WHERE code=?", [$code]) ?? fail("Ledger account $code is missing.", 500));
}
function gl(int $id): array {
    $a = row("SELECT * FROM gl_accounts WHERE id=?", [$id]);
    if (!$a) fail('Account not found.');
    return $a;
}
function cash_acc(?int $id): array {
    if (!$id) fail('Choose a company account.');
    $a = gl($id);
    if ($a['subtype'] !== 'cash' || !$a['active']) fail('Choose a valid company account.');
    return $a;
}
function category_acc(?int $id): array {
    if (!$id) fail('Choose a category.');
    $a = gl($id);
    if ($a['type'] !== 'expense' || !$a['active']) fail('Choose a valid expense category.');
    return $a;
}

/** Signed native amount on a cash account for a PKR value. */
function cash_native(array $acc, float $pkr, ?string $sameCur = null, ?float $sameAmt = null, string $key = 'native'): float {
    if ($acc['currency'] === BASE_CUR) return r2($pkr);
    if ($sameCur !== null && $acc['currency'] === $sameCur) return r2((float)$sameAmt);
    $nv = n($key);
    if ($nv <= 0) {
        $rt = latest_rate($acc['currency']);
        if (!$rt) fail("Enter the amount in {$acc['currency']} for the {$acc['name']} account.");
        $nv = $pkr / $rt;
    }
    return r2($nv);
}

/**
 * Post a balanced entry. Each line: acc, dr, cr, and optionally cur, native, rate,
 * client, project, employee, shareholder, vendor.
 */
function post_entry(string $date, string $memo, string $source, ?int $sourceId, array $lines, ?int $voidOf = null): int {
    $dr = 0.0; $cr = 0.0; $clean = [];
    foreach ($lines as $l) {
        $d = r2((float)($l['dr'] ?? 0)); $c = r2((float)($l['cr'] ?? 0));
        if ($d < 0) { $c += -$d; $d = 0.0; }
        if ($c < 0) { $d += -$c; $c = 0.0; }
        if ($d == 0.0 && $c == 0.0 && r2((float)($l['native'] ?? 0)) == 0.0) continue;
        $dr += $d; $cr += $c;
        $clean[] = $l + ['dr' => 0, 'cr' => 0];
        $clean[array_key_last($clean)]['dr'] = $d; $clean[array_key_last($clean)]['cr'] = $c;
    }
    if (!$clean) fail('Nothing to post: the amount is zero.');
    if (abs($dr - $cr) > 0.009) fail('Internal error: the accounting entry does not balance (' . $dr . ' vs ' . $cr . ').', 500);
    $u = user();
    $eid = insert('journal_entries', ['entry_date' => $date, 'memo' => mb_substr($memo, 0, 255), 'source' => $source, 'source_id' => $sourceId,
        'void_of' => $voidOf, 'is_void' => $voidOf ? 1 : 0, 'created_by' => $u['id'] ?? null]);
    foreach ($clean as $l) {
        insert('journal_lines', ['entry_id' => $eid, 'account_id' => (int)$l['acc'], 'debit' => $l['dr'], 'credit' => $l['cr'],
            'currency' => $l['cur'] ?? BASE_CUR, 'native' => r2((float)($l['native'] ?? ($l['dr'] - $l['cr']))), 'fx_rate' => (float)($l['rate'] ?? 1),
            'client_id' => $l['client'] ?? null, 'project_id' => $l['project'] ?? null, 'employee_id' => $l['employee'] ?? null,
            'shareholder_id' => $l['shareholder'] ?? null, 'vendor_id' => $l['vendor'] ?? null]);
    }
    return $eid;
}

/** Reverse an entry (same date so period reports stay clean). */
function void_entry(?int $entryId): void {
    if (!$entryId) return;
    $e = row("SELECT * FROM journal_entries WHERE id=?", [$entryId]);
    if (!$e || $e['is_void']) return;
    $lines = [];
    foreach (rows("SELECT * FROM journal_lines WHERE entry_id=?", [$entryId]) as $l)
        $lines[] = ['acc' => $l['account_id'], 'dr' => (float)$l['credit'], 'cr' => (float)$l['debit'], 'cur' => $l['currency'], 'native' => -(float)$l['native'],
            'rate' => $l['fx_rate'], 'client' => $l['client_id'], 'project' => $l['project_id'], 'employee' => $l['employee_id'],
            'shareholder' => $l['shareholder_id'], 'vendor' => $l['vendor_id']];
    post_entry($e['entry_date'], 'VOID: ' . $e['memo'], $e['source'], $e['source_id'] === null ? null : (int)$e['source_id'], $lines, (int)$entryId);
    q("UPDATE journal_entries SET is_void=1 WHERE id=?", [$entryId]);
}

/** A cash-account line. $pkr > 0 = money in. */
function cash_line(array $acc, float $pkr, float $native, array $extra = []): array {
    if ($native < 0) {
        $bal = (float)val("SELECT COALESCE(SUM(native),0) FROM journal_lines WHERE account_id=?", [$acc['id']]);
        if ($bal + $native < -0.004) fail("Not enough balance in {$acc['name']}: it holds {$acc['currency']} " . number_format($bal, 2)
            . ". If the account really has more money, add its opening balance under Accounts & Cash first.");
    }
    $rate = ($native != 0.0) ? abs($pkr / $native) : 1;
    return ['acc' => (int)$acc['id'], 'dr' => $pkr > 0 ? $pkr : 0, 'cr' => $pkr < 0 ? -$pkr : 0, 'cur' => $acc['currency'], 'native' => $native, 'rate' => $rate] + $extra;
}

function cash_accounts(bool $activeOnly = true): array {
    $out = [];
    $sql = "SELECT a.id,a.code,a.name,a.kind,a.currency,a.active,a.notes,
              COALESCE(SUM(l.native),0) native_balance, COALESCE(SUM(l.debit-l.credit),0) book_pkr
            FROM gl_accounts a LEFT JOIN journal_lines l ON l.account_id=a.id
            WHERE a.subtype='cash' " . ($activeOnly ? "AND a.active=1 " : "") . "GROUP BY a.id ORDER BY a.code";
    foreach (rows($sql) as $a) {
        $a['native_balance'] = (float)$a['native_balance']; $a['book_pkr'] = (float)$a['book_pkr'];
        $rate = latest_rate($a['currency']);
        $a['rate'] = $rate;
        $a['value_pkr'] = $a['currency'] === BASE_CUR ? $a['native_balance'] : ($rate ? r2($a['native_balance'] * $rate) : $a['book_pkr']);
        $out[] = $a;
    }
    return $out;
}
function account_balance(string $code): float {
    return (float)val("SELECT COALESCE(SUM(l.debit-l.credit),0) FROM journal_lines l JOIN gl_accounts a ON a.id=l.account_id WHERE a.code=?", [$code]);
}

/** Income and expense totals for a date range, in PKR. */
function pnl_totals(string $from, string $to): array {
    $r = row("SELECT COALESCE(SUM(CASE WHEN a.type='income' THEN l.credit-l.debit ELSE 0 END),0) income,
                     COALESCE(SUM(CASE WHEN a.type='expense' THEN l.debit-l.credit ELSE 0 END),0) expense
              FROM journal_lines l JOIN journal_entries e ON e.id=l.entry_id JOIN gl_accounts a ON a.id=l.account_id
              WHERE e.entry_date BETWEEN ? AND ?", [$from, $to]);
    return ['income' => (float)$r['income'], 'expense' => (float)$r['expense'], 'profit' => r2((float)$r['income'] - (float)$r['expense'])];
}
function month_bounds(string $period): array { return [$period . '-01', date('Y-m-t', strtotime($period . '-01'))]; }
