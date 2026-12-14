<?php
declare(strict_types=1);
/**
 * DEVSYNX ERP core library: configuration, database, sessions, auth, audit.
 * No secrets live in this file or in the repository. Database credentials are
 * written by the one-time setup screen into a private .env file on the server.
 */
defined('ERP') or exit;

const ERP_VERSION = '1.0.0';
const BASE_CUR = 'PKR';
const SESSION_IDLE = 1800;      // 30 minutes
const SESSION_MAX = 43200;      // 12 hours
date_default_timezone_set('Asia/Karachi');

class ApiError extends Exception {
    public int $status;
    public function __construct(string $m, int $status = 400) { parent::__construct($m); $this->status = $status; }
}

function respond($data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRESERVE_ZERO_FRACTION);
    exit;
}
function fail(string $msg, int $status = 400): void { throw new ApiError($msg, $status); }

/* ---------- private storage (outside the web root when possible) ---------- */
function private_dir(): string {
    static $d = null;
    if ($d) return $d;
    $env = getenv('ERP_PRIVATE_DIR');
    $cands = $env ? [$env] : [dirname(ERP_ROOT, 2) . '/.devsynx-erp', ERP_ROOT . '/app/data'];
    // Prefer a location that already holds a config
    foreach ($cands as $c) if (is_file($c . '/.env.php')) return $d = $c;
    foreach ($cands as $c) {
        if ((is_dir($c) || @mkdir($c, 0700, true)) && is_writable($c)) return $d = $c;
    }
    respond(['ok' => false, 'error' => 'Server storage is not writable. Contact the administrator.'], 500);
}
function cfg(?string $k = null, $default = null) {
    $c = &$GLOBALS['__erp_cfg'];
    if ($c === null) {
        $c = [];
        $f = private_dir() . '/.env.php';
        if (is_file($f)) {
            foreach (file($f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
                if ($line === '' || $line[0] === '<' || $line[0] === '#') continue;
                $p = strpos($line, '=');
                if ($p === false) continue;
                $c[trim(substr($line, 0, $p))] = base64_decode(trim(substr($line, $p + 1)), true) ?: '';
            }
        }
    }
    if ($k === null) return $c;
    return $c[$k] ?? $default;
}
function write_cfg(array $vals): void {
    $out = "<?php exit; ?>\n# DEVSYNX ERP environment. Values are base64 encoded. Do not share this file.\n";
    foreach ($vals as $k => $v) $out .= $k . '=' . base64_encode((string)$v) . "\n";
    $f = private_dir() . '/.env.php';
    if (@file_put_contents($f, $out, LOCK_EX) === false) fail('Could not write the configuration file.', 500);
    @chmod($f, 0600);
    $GLOBALS['__erp_cfg'] = null;
}
function configured(): bool { return cfg('DB_PASS') !== null && cfg('APP_KEY') !== null; }

/* ---------- database ---------- */
function db_connect(string $host, string $name, string $user, string $pass): PDO {
    return new PDO("mysql:host=$host;dbname=$name;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4, time_zone = '+05:00', sql_mode = 'STRICT_TRANS_TABLES,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION'",
    ]);
}
function db(): PDO {
    static $pdo = null;
    if (!$pdo) {
        if (!configured()) fail('not_configured', 503);
        $pdo = db_connect(cfg('DB_HOST', 'localhost'), cfg('DB_NAME'), cfg('DB_USER'), cfg('DB_PASS'));
    }
    return $pdo;
}
function q(string $sql, array $p = []): PDOStatement { $s = db()->prepare($sql); $s->execute($p); return $s; }
function rows(string $sql, array $p = []): array { return q($sql, $p)->fetchAll(); }
function row(string $sql, array $p = []): ?array { $r = q($sql, $p)->fetch(); return $r ?: null; }
function val(string $sql, array $p = []) { $r = q($sql, $p)->fetch(PDO::FETCH_NUM); return $r ? $r[0] : null; }
function insert(string $table, array $d): int {
    $cols = array_keys($d);
    q("INSERT INTO `$table` (`" . implode('`,`', $cols) . "`) VALUES (" . implode(',', array_fill(0, count($cols), '?')) . ")", array_values($d));
    return (int)db()->lastInsertId();
}
function update(string $table, array $d, int $id): void {
    if (!$d) return;
    q("UPDATE `$table` SET " . implode(',', array_map(fn($c) => "`$c`=?", array_keys($d))) . " WHERE id=?", [...array_values($d), $id]);
}
function tx(callable $fn) {
    $pdo = db();
    if ($pdo->inTransaction()) return $fn();
    $pdo->beginTransaction();
    try { $r = $fn(); $pdo->commit(); return $r; }
    catch (Throwable $e) { if ($pdo->inTransaction()) $pdo->rollBack(); throw $e; }
}
function setting(string $k, $default = null) {
    static $cache = null;
    if ($cache === null) { $cache = []; foreach (rows("SELECT k,v FROM settings") as $r) $cache[$r['k']] = $r['v']; }
    return $cache[$k] ?? $default;
}
function set_setting(string $k, string $v): void { q("INSERT INTO settings (k,v) VALUES (?,?) ON DUPLICATE KEY UPDATE v=VALUES(v)", [$k, $v]); }

/* ---------- input helpers ---------- */
function in(string $k, $default = null) { global $IN; return $IN[$k] ?? $default; }
function s(string $k, int $max = 255, bool $required = false): string {
    $v = in($k, '');
    if (is_array($v)) fail("Invalid value for $k");
    $v = trim((string)$v);
    if ($required && $v === '') fail(ucfirst(str_replace('_', ' ', $k)) . ' is required.');
    if (mb_strlen($v) > $max) fail(ucfirst(str_replace('_', ' ', $k)) . " is too long (max $max characters).");
    return $v;
}
function sn(string $k, int $max = 255): ?string { $v = s($k, $max); return $v === '' ? null : $v; }
function n(string $k, bool $required = false, bool $allowNeg = false): float {
    $v = in($k, '');
    if (is_array($v)) fail("Invalid value for $k");
    $v = str_replace([',', ' '], '', (string)$v);
    if ($v === '') { if ($required) fail(ucfirst(str_replace('_', ' ', $k)) . ' is required.'); return 0.0; }
    if (!is_numeric($v)) fail(ucfirst(str_replace('_', ' ', $k)) . ' must be a number.');
    $f = (float)$v;
    if (!$allowNeg && $f < 0) fail(ucfirst(str_replace('_', ' ', $k)) . ' cannot be negative.');
    if (abs($f) > 1e13) fail('Amount is too large.');
    return $f;
}
function i(string $k, bool $required = false): ?int {
    $v = in($k, '');
    if ($v === '' || $v === null) { if ($required) fail(ucfirst(str_replace('_', ' ', $k)) . ' is required.'); return null; }
    if (!is_numeric($v)) fail("Invalid value for $k");
    return (int)$v;
}
function d(string $k, bool $required = false): ?string {
    $v = trim((string)in($k, ''));
    if ($v === '') { if ($required) fail(ucfirst(str_replace('_', ' ', $k)) . ' is required.'); return null; }
    $dt = DateTime::createFromFormat('Y-m-d', $v);
    if (!$dt || $dt->format('Y-m-d') !== $v) fail(ucfirst(str_replace('_', ' ', $k)) . ' is not a valid date.');
    $y = (int)$dt->format('Y');
    if ($y < 2000 || $y > 2100) fail('Date is out of range.');
    return $v;
}
function opt(string $k, array $allowed, ?string $default = null): string {
    $v = (string)in($k, $default ?? '');
    if (!in_array($v, $allowed, true)) { if ($default !== null && $v === '') return $default; fail("Invalid value for $k"); }
    return $v;
}
function period(string $k = 'period'): string {
    $v = (string)in($k, date('Y-m'));
    if (!preg_match('/^\d{4}-(0[1-9]|1[0-2])$/', $v)) fail('Invalid month.');
    return $v;
}
function r2(float $x): float { return round($x, 2); }
function today(): string { return date('Y-m-d'); }
function client_ip(): string { return substr($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0', 0, 45); }

/* ---------- session and auth ---------- */
function start_session(): void {
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    $path = rtrim(dirname(dirname($_SERVER['SCRIPT_NAME'] ?? '/erp/api/index.php')), '/') . '/';
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.gc_maxlifetime', (string)SESSION_MAX);
    $sp = private_dir() . '/sessions';
    if (is_dir($sp) || @mkdir($sp, 0700, true)) session_save_path($sp);
    session_name('DSXERP');
    session_set_cookie_params(['lifetime' => 0, 'path' => $path, 'secure' => $secure, 'httponly' => true, 'samesite' => 'Strict']);
    session_start();
    $now = time();
    if (isset($_SESSION['uid'])) {
        $ua = hash('sha256', $_SERVER['HTTP_USER_AGENT'] ?? '');
        if (($now - ($_SESSION['seen'] ?? 0)) > SESSION_IDLE || ($now - ($_SESSION['born'] ?? 0)) > SESSION_MAX || ($_SESSION['ua'] ?? '') !== $ua) {
            $_SESSION = []; session_regenerate_id(true);
        } else $_SESSION['seen'] = $now;
    }
}
function csrf_token(): string {
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
    return $_SESSION['csrf'];
}
function csrf_check(): void {
    $t = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!is_string($t) || $t === '' || !hash_equals($_SESSION['csrf'] ?? '', $t)) fail('Your session has expired. Please reload the page and sign in again.', 419);
}

const ROLES = ['super_admin' => 'Super Admin / CEO', 'finance' => 'Finance Manager', 'hr' => 'HR Manager', 'pm' => 'Project Manager', 'employee' => 'Employee'];
const PERMS = [
    'super_admin' => ['*'],
    'finance' => ['dashboard', 'analytics', 'accounts', 'revenue', 'expenses', 'expenses.submit', 'expenses.approve', 'transactions', 'invoices',
        'subscriptions', 'clients', 'vendors', 'projects', 'employees.view', 'payroll', 'reports', 'budgets', 'rates', 'self'],
    'hr' => ['employees', 'employees.view', 'payroll', 'attendance', 'self'],
    'pm' => ['projects.own', 'expenses.submit', 'self'],
    'employee' => ['self'],
];
function user(): ?array {
    static $u = false;
    if ($u !== false) return $u;
    if (empty($_SESSION['uid'])) return $u = null;
    $u = row("SELECT id,name,email,role,employee_id,totp_enabled,active,must_change FROM users WHERE id=?", [$_SESSION['uid']]);
    if (!$u || !$u['active']) { $_SESSION = []; return $u = null; }
    return $u;
}
function can(string $perm): bool {
    $u = user(); if (!$u) return false;
    $p = PERMS[$u['role']] ?? [];
    return in_array('*', $p, true) || in_array($perm, $p, true);
}
function need(string ...$perms): void {
    if (!user()) fail('Please sign in.', 401);
    foreach ($perms as $p) if (can($p)) return;
    fail('You do not have permission to do this.', 403);
}
function perms_list(): array {
    $u = user(); if (!$u) return [];
    return PERMS[$u['role']] ?? [];
}

function password_problems(string $pw, string $email = ''): ?string {
    if (strlen($pw) < 12) return 'Password must be at least 12 characters.';
    if (strlen($pw) > 200) return 'Password is too long.';
    if (!preg_match('/[a-z]/', $pw) || !preg_match('/[A-Z]/', $pw) || !preg_match('/\d/', $pw) || !preg_match('/[^a-zA-Z0-9]/', $pw))
        return 'Password needs an uppercase letter, a lowercase letter, a number and a symbol.';
    $low = strtolower($pw);
    foreach (['password', 'devsynx', 'qwerty', '123456', 'admin', 'allah', 'pakistan', 'welcome'] as $bad)
        if (str_contains($low, $bad)) return "Password must not contain common words like \"$bad\".";
    $local = strtolower(explode('@', $email)[0] ?? '');
    if (strlen($local) >= 4 && str_contains($low, $local)) return 'Password must not contain your email name.';
    if (preg_match('/(.)\1{3,}/', $pw)) return 'Password must not repeat the same character four times in a row.';
    return null;
}
function hash_password(string $pw): string {
    return defined('PASSWORD_ARGON2ID') ? password_hash($pw, PASSWORD_ARGON2ID) : password_hash($pw, PASSWORD_BCRYPT, ['cost' => 12]);
}

/* ---------- encryption for 2FA secrets ---------- */
function app_key(): string { return base64_decode((string)cfg('APP_KEY')); }
function enc(string $plain): string {
    $iv = random_bytes(12); $tag = '';
    $ct = openssl_encrypt($plain, 'aes-256-gcm', app_key(), OPENSSL_RAW_DATA, $iv, $tag);
    return base64_encode($iv . $tag . $ct);
}
function dec(string $blob): ?string {
    $raw = base64_decode($blob, true); if ($raw === false || strlen($raw) < 29) return null;
    $pt = openssl_decrypt(substr($raw, 28), 'aes-256-gcm', app_key(), OPENSSL_RAW_DATA, substr($raw, 0, 12), substr($raw, 12, 16));
    return $pt === false ? null : $pt;
}

/* ---------- TOTP (RFC 6238) ---------- */
function b32_encode(string $bin): string {
    $a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'; $bits = ''; $out = '';
    foreach (str_split($bin) as $c) $bits .= str_pad(decbin(ord($c)), 8, '0', STR_PAD_LEFT);
    foreach (str_split($bits, 5) as $chunk) $out .= $a[bindec(str_pad($chunk, 5, '0'))];
    return $out;
}
function b32_decode(string $s): string {
    $a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'; $bits = ''; $out = '';
    foreach (str_split(strtoupper(preg_replace('/[^A-Za-z2-7]/', '', $s))) as $c) $bits .= str_pad(decbin(strpos($a, $c)), 5, '0', STR_PAD_LEFT);
    foreach (str_split($bits, 8) as $chunk) if (strlen($chunk) === 8) $out .= chr(bindec($chunk));
    return $out;
}
function totp_at(string $secretB32, int $step): string {
    $h = hash_hmac('sha1', pack('N*', 0) . pack('N*', $step), b32_decode($secretB32), true);
    $o = ord($h[19]) & 0xf;
    $code = ((ord($h[$o]) & 0x7f) << 24 | ord($h[$o + 1]) << 16 | ord($h[$o + 2]) << 8 | ord($h[$o + 3])) % 1000000;
    return str_pad((string)$code, 6, '0', STR_PAD_LEFT);
}
/** Returns the matched time step or 0. */
function totp_verify(string $secretB32, string $code, int $lastStep = 0): int {
    $code = preg_replace('/\D/', '', $code);
    if (strlen($code) !== 6) return 0;
    $now = intdiv(time(), 30);
    foreach ([0, -1, 1] as $w) {
        $st = $now + $w;
        if ($st > $lastStep && hash_equals(totp_at($secretB32, $st), $code)) return $st;
    }
    return 0;
}

/* ---------- audit log (append only, hash chained) ---------- */
function audit(string $action, string $entity, $entityId = null, $before = null, $after = null): void {
    $u = user();
    $prev = (string)(val("SELECT hash FROM audit_logs ORDER BY id DESC LIMIT 1") ?? '');
    $rec = [
        'at' => date('Y-m-d H:i:s'), 'user_id' => $u['id'] ?? null, 'user_name' => $u['name'] ?? 'system', 'ip' => client_ip(),
        'action' => $action, 'entity' => $entity, 'entity_id' => $entityId === null ? null : (string)$entityId,
        'before_json' => $before === null ? null : json_encode($before, JSON_UNESCAPED_UNICODE),
        'after_json' => $after === null ? null : json_encode($after, JSON_UNESCAPED_UNICODE),
    ];
    $rec['prev_hash'] = $prev;
    $rec['hash'] = audit_hash($rec);
    insert('audit_logs', $rec);
}
function audit_hash(array $r): string {
    return hash_hmac('sha256', implode('|', [$r['prev_hash'], $r['at'], $r['user_id'] ?? '', $r['user_name'], $r['ip'], $r['action'], $r['entity'],
        $r['entity_id'] ?? '', $r['before_json'] ?? '', $r['after_json'] ?? '']), app_key());
}

/* ---------- currencies ---------- */
function currencies(): array { static $c = null; return $c ??= array_column(rows("SELECT code FROM currencies WHERE active=1 ORDER BY code='PKR' DESC, code"), 'code'); }
function cur(string $k = 'currency', string $default = BASE_CUR): string {
    $v = strtoupper(trim((string)in($k, $default)));
    if ($v === '') $v = $default;
    if (!in_array($v, currencies(), true)) fail('Unknown currency.');
    return $v;
}
function latest_rate(string $cur, ?string $date = null): ?float {
    if ($cur === BASE_CUR) return 1.0;
    $r = val("SELECT rate FROM exchange_rates WHERE currency=? AND rate_date<=? ORDER BY rate_date DESC LIMIT 1", [$cur, $date ?? today()]);
    if ($r === null) $r = val("SELECT rate FROM exchange_rates WHERE currency=? ORDER BY rate_date ASC LIMIT 1", [$cur]);
    return $r === null ? null : (float)$r;
}
/** Read a rate from input (required for non-PKR), remember it for that date. */
function rate_in(string $cur, string $date, string $k = 'fx_rate'): float {
    if ($cur === BASE_CUR) return 1.0;
    $r = n($k);
    if ($r <= 0) { $r = latest_rate($cur, $date) ?? 0.0; }
    if ($r <= 0) fail("Enter the exchange rate for $cur (how many PKR for 1 $cur).");
    if ($r > 100000) fail('Exchange rate looks wrong.');
    q("INSERT INTO exchange_rates (currency,rate_date,rate) VALUES (?,?,?) ON DUPLICATE KEY UPDATE rate=VALUES(rate)", [$cur, $date, $r]);
    return $r;
}
