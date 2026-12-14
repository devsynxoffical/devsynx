<?php
declare(strict_types=1);
defined('ERP') or exit;

function save_row(string $table, array $data, string $entity): int {
    $id = i('id');
    if ($id) {
        $before = row("SELECT * FROM `$table` WHERE id=?", [$id]);
        if (!$before) fail('Record not found.', 404);
        update($table, $data, $id);
        audit('update', $entity, $id, array_intersect_key($before, $data), $data);
    } else {
        $id = insert($table, $data);
        audit('create', $entity, $id, null, $data);
    }
    return $id;
}
function email_in(string $k, bool $required = false): ?string {
    $e = strtolower(s($k, 190, $required));
    if ($e === '') return null;
    if (!filter_var($e, FILTER_VALIDATE_EMAIL)) fail('Enter a valid email address.');
    return $e;
}

function lookups(): array {
    $o = ['base' => BASE_CUR, 'roles' => ROLES, 'currencies' => rows("SELECT code,name,symbol FROM currencies WHERE active=1 ORDER BY code='PKR' DESC, code")];
    foreach ($o['currencies'] as &$c) $c['rate'] = latest_rate($c['code']);
    unset($c);
    if (can('accounts') || can('payroll') || can('expenses.approve'))
        $o['accounts'] = rows("SELECT id,name,currency,kind FROM gl_accounts WHERE subtype='cash' AND active=1 ORDER BY code");
    if (can('expenses.submit') || can('expenses'))
        $o['categories'] = rows("SELECT id,name FROM gl_accounts WHERE type='expense' AND subtype='expense' AND active=1 ORDER BY code");
    if (can('revenue')) $o['income_accounts'] = rows("SELECT id,name FROM gl_accounts WHERE type='income' AND subtype<>'fx' AND active=1 ORDER BY code");
    if (can('clients')) $o['clients'] = rows("SELECT id,name,company,currency FROM clients WHERE active=1 ORDER BY name");
    if (can('vendors')) $o['vendors'] = rows("SELECT id,name FROM vendors WHERE active=1 ORDER BY name");
    if (can('projects')) $o['projects'] = rows("SELECT id,name,client_id,currency FROM projects ORDER BY name");
    elseif (can('projects.own')) $o['projects'] = rows("SELECT id,name,client_id,currency FROM projects WHERE manager_user_id=? ORDER BY name", [user()['id']]);
    if (can('employees.view')) $o['employees'] = rows("SELECT id,name,designation,status FROM employees ORDER BY name");
    if (can('settings')) $o['users'] = rows("SELECT id,name,role FROM users WHERE active=1 ORDER BY name");
    return $o;
}

rd('boot', function () {
    if (!configured()) return ['configured' => false];
    try { $has = (int)val("SELECT COUNT(*) FROM users"); } catch (Throwable $e) { return ['configured' => false]; }
    if (!$has) return ['configured' => false];
    if ((int)setting('schema_version', '0') < SCHEMA_VERSION) migrate();
    $u = user();
    $out = ['configured' => true, 'csrf' => csrf_token(), 'version' => ERP_VERSION, 'user' => null, 'company' => setting('company_name')];
    if ($u) {
        $out['user'] = ['id' => (int)$u['id'], 'name' => $u['name'], 'email' => $u['email'], 'role' => $u['role'], 'role_name' => ROLES[$u['role']] ?? $u['role'],
            'employee_id' => $u['employee_id'], 'totp_enabled' => (int)$u['totp_enabled'], 'must_change' => (int)$u['must_change']];
        $out['perms'] = perms_list();
        if (!$u['must_change']) {
            if (can('invoices') && ($_SESSION['ret_sync'] ?? '') !== today() . SCHEMA_VERSION . 'b') { tx(function () { fixed_due_sync(); retainers_sync(); }); $_SESSION['ret_sync'] = today() . SCHEMA_VERSION . 'b'; }
            $out['meta'] = lookups();
        }
    }
    return $out;
});
rd('lookups', function () { need('self'); return lookups(); });

wr('setup.run', function () {
    $f = private_dir() . '/setup_attempts.json'; $now = time();
    $a = is_file($f) ? (json_decode((string)file_get_contents($f), true) ?: []) : [];
    $a = array_values(array_filter($a, fn($t) => $t > $now - 3600));
    if (count($a) >= 8) fail('Too many setup attempts. Try again in an hour.', 429);
    $a[] = $now; @file_put_contents($f, json_encode($a), LOCK_EX);
    if (configured()) {
        $n = 0;
        try { $n = (int)val("SELECT COUNT(*) FROM users"); } catch (PDOException $e) { $n = 0; }
        if ($n > 0) fail('This system is already set up. Sign in instead.', 409);
    }
    $name = s('db_name', 64, true); $usr = s('db_user', 64, true); $pass = (string)in('db_pass', '');
    if (!preg_match('/^[A-Za-z0-9_]+$/', $name) || !preg_match('/^[A-Za-z0-9_]+$/', $usr)) fail('Database name and user may contain only letters, numbers and underscores.');
    if ($pass === '' || strlen($pass) > 200) fail('Database password is required.');
    $admin = s('name', 120, true); $email = email_in('email', true); $pw = (string)in('password', '');
    if ($p = password_problems($pw, $email)) fail($p);
    $host = getenv('ERP_DB_HOST') ?: 'localhost';
    try { db_connect($host, $name, $usr, $pass); }
    catch (PDOException $e) { fail('Could not connect to the database with these details. Check the database name, user and password in cPanel.'); }
    write_cfg(['DB_HOST' => $host, 'DB_NAME' => $name, 'DB_USER' => $usr, 'DB_PASS' => $pass, 'APP_KEY' => cfg('APP_KEY') ?: base64_encode(random_bytes(32))]);
    migrate();
    if ((int)val("SELECT COUNT(*) FROM users") === 0) {
        $id = insert('users', ['name' => $admin, 'email' => $email, 'pass_hash' => hash_password($pw), 'role' => 'super_admin', 'pw_changed_at' => date('Y-m-d H:i:s')]);
        audit('setup', 'system', $id, null, ['admin' => $email]);
    }
    return ['done' => true, 'weak_db_password' => password_problems($pass) !== null];
});

/* ---------- authentication ---------- */
wr('auth.login', function () {
    $email = strtolower(s('email', 190, true)); $pw = (string)in('password', ''); $ip = client_ip();
    $W = "ok=0 AND at > NOW() - INTERVAL 15 MINUTE";
    $fp = (int)val("SELECT COUNT(*) FROM login_attempts WHERE email=? AND ip=? AND $W", [$email, $ip]);
    $fe = (int)val("SELECT COUNT(*) FROM login_attempts WHERE email=? AND $W", [$email]);
    $fi = (int)val("SELECT COUNT(*) FROM login_attempts WHERE ip=? AND $W", [$ip]);
    if ($fp >= 5 || $fe >= 20 || $fi >= 15) fail('Too many failed attempts. Try again in 15 minutes.', 429);
    $u = row("SELECT * FROM users WHERE email=?", [$email]);
    $ok = password_verify($pw, $u['pass_hash'] ?? '$2y$12$C6UzMDM.H6dfI/f/IKcEeO5pYh0iSeBHqk9mV1d0gB3mY1yT1fT6K') && $u && $u['active'];
    if ($ok && $u['totp_enabled']) {
        $code = s('code', 20);
        if ($code === '') return ['need_2fa' => true];
        $st = totp_verify((string)dec((string)$u['totp_secret']), $code, (int)$u['totp_last_step']);
        if ($st) q("UPDATE users SET totp_last_step=? WHERE id=?", [$st, $u['id']]);
        else {
            $codes = json_decode((string)$u['backup_codes'], true) ?: [];
            $hx = hash('sha256', strtolower(preg_replace('/[^a-zA-Z0-9]/', '', $code)));
            $k = array_search($hx, $codes, true);
            if ($k === false) $ok = false;
            else { unset($codes[$k]); q("UPDATE users SET backup_codes=? WHERE id=?", [json_encode(array_values($codes)), $u['id']]); }
        }
    }
    insert('login_attempts', ['email' => $email, 'ip' => $ip, 'ok' => $ok ? 1 : 0]);
    if (!$ok) { audit('login_failed', 'user', $u['id'] ?? null, null, ['email' => $email]); fail('Incorrect email, password or code.', 401); }
    session_regenerate_id(true);
    $_SESSION = ['uid' => (int)$u['id'], 'born' => time(), 'seen' => time(), 'ua' => hash('sha256', $_SERVER['HTTP_USER_AGENT'] ?? '')];
    if (password_needs_rehash($u['pass_hash'], defined('PASSWORD_ARGON2ID') ? PASSWORD_ARGON2ID : PASSWORD_BCRYPT)) q("UPDATE users SET pass_hash=? WHERE id=?", [hash_password($pw), $u['id']]);
    q("UPDATE users SET last_login=NOW() WHERE id=?", [$u['id']]);
    q("DELETE FROM login_attempts WHERE at < NOW() - INTERVAL 30 DAY");
    audit('login', 'user', $u['id']);
    return ['signed_in' => true, 'csrf' => csrf_token()];
});
wr('auth.logout', function () {
    if (user()) audit('logout', 'user', user()['id']);
    $_SESSION = []; session_destroy();
    return ['signed_out' => true];
});
wr('auth.password', function () {
    need('self'); $u = row("SELECT * FROM users WHERE id=?", [user()['id']]);
    if (!password_verify((string)in('current', ''), $u['pass_hash'])) fail('Your current password is not correct.');
    $pw = (string)in('password', '');
    if ($p = password_problems($pw, $u['email'])) fail($p);
    if (password_verify($pw, $u['pass_hash'])) fail('Choose a password you have not used here before.');
    q("UPDATE users SET pass_hash=?, must_change=0, pw_changed_at=NOW() WHERE id=?", [hash_password($pw), $u['id']]);
    audit('password_change', 'user', $u['id']);
    return ['changed' => true];
});
wr('auth.totp_begin', function () {
    need('self');
    $secret = b32_encode(random_bytes(20)); $_SESSION['totp_tmp'] = $secret;
    return ['secret' => $secret, 'uri' => 'otpauth://totp/' . rawurlencode('DEVSYNX ERP:' . user()['email']) . '?secret=' . $secret . '&issuer=' . rawurlencode('DEVSYNX ERP') . '&digits=6&period=30'];
});
wr('auth.totp_enable', function () {
    need('self'); $secret = $_SESSION['totp_tmp'] ?? '';
    if ($secret === '') fail('Start the two-step setup again.');
    $st = totp_verify($secret, s('code', 10, true));
    if (!$st) fail('That code is not correct. Check the time on your phone and try again.');
    $codes = []; for ($k = 0; $k < 8; $k++) $codes[] = bin2hex(random_bytes(5));
    q("UPDATE users SET totp_secret=?, totp_enabled=1, totp_last_step=?, backup_codes=? WHERE id=?",
        [enc($secret), $st, json_encode(array_map(fn($c) => hash('sha256', $c), $codes)), user()['id']]);
    unset($_SESSION['totp_tmp']);
    audit('2fa_enabled', 'user', user()['id']);
    return ['backup_codes' => $codes];
});
wr('auth.totp_disable', function () {
    need('self'); $u = row("SELECT * FROM users WHERE id=?", [user()['id']]);
    if (!password_verify((string)in('current', ''), $u['pass_hash'])) fail('Your password is not correct.');
    q("UPDATE users SET totp_secret=NULL, totp_enabled=0, backup_codes=NULL WHERE id=?", [$u['id']]);
    audit('2fa_disabled', 'user', $u['id']);
    return ['disabled' => true];
});

/* ---------- users, settings, logs (Super Admin only) ---------- */
rd('users.list', function () {
    need('settings');
    return rows("SELECT u.id,u.name,u.email,u.role,u.employee_id,u.totp_enabled,u.active,u.must_change,u.last_login,e.name employee FROM users u LEFT JOIN employees e ON e.id=u.employee_id ORDER BY u.name");
});
wr('users.save', function () {
    need('settings'); $id = i('id');
    $role = opt('role', array_keys(ROLES));
    $d = ['name' => s('name', 120, true), 'email' => email_in('email', true), 'role' => $role, 'employee_id' => i('employee_id'), 'active' => in('active', 1) ? 1 : 0];
    if (val("SELECT id FROM users WHERE email=? AND id<>?", [$d['email'], $id ?? 0])) fail('Another user already has this email.');
    if ($id) {
        $me = (int)user()['id'];
        if ($id === $me && (!$d['active'] || $role !== 'super_admin')) fail('You cannot deactivate yourself or remove your own admin role.');
    } else {
        $pw = (string)in('password', '');
        if ($p = password_problems($pw, $d['email'])) fail($p);
        $d['pass_hash'] = hash_password($pw); $d['must_change'] = 1;
    }
    $log = $d; unset($log['pass_hash']);
    if ($id) { $b = row("SELECT name,email,role,employee_id,active FROM users WHERE id=?", [$id]); if (!$b) fail('User not found.', 404); update('users', $d, $id); audit('update', 'user', $id, $b, $log); }
    else { $id = insert('users', $d); audit('create', 'user', $id, null, $log); }
    return ['id' => $id];
});
wr('users.reset', function () {
    need('settings'); $id = i('id', true); $u = row("SELECT email FROM users WHERE id=?", [$id]);
    if (!$u) fail('User not found.', 404);
    $pw = (string)in('password', '');
    if ($p = password_problems($pw, $u['email'])) fail($p);
    q("UPDATE users SET pass_hash=?, must_change=1 WHERE id=?", [hash_password($pw), $id]);
    q("DELETE FROM login_attempts WHERE email=?", [$u['email']]);
    if (in('reset_2fa')) q("UPDATE users SET totp_secret=NULL, totp_enabled=0, backup_codes=NULL WHERE id=?", [$id]);
    audit('password_reset', 'user', $id, null, ['reset_2fa' => (bool)in('reset_2fa')]);
    return ['reset' => true];
});
rd('settings.get', function () {
    need('settings'); $o = [];
    foreach (['company_name', 'company_address', 'company_email', 'company_phone', 'company_ntn', 'invoice_prefix', 'invoice_footer', 'invoice_due_days', 'bank_details'] as $k) $o[$k] = setting($k, '');
    return $o;
});
wr('settings.save', function () {
    need('settings'); $after = [];
    foreach (['company_name' => 160, 'company_address' => 255, 'company_email' => 190, 'company_phone' => 40, 'company_ntn' => 40, 'invoice_prefix' => 12, 'invoice_footer' => 255, 'bank_details' => 500] as $k => $max) {
        if (in($k) === null) continue; $v = s($k, $max); set_setting($k, $v); $after[$k] = $v;
    }
    if (in('invoice_due_days') !== null) { $v = (string)max(0, min(365, (int)in('invoice_due_days'))); set_setting('invoice_due_days', $v); $after['invoice_due_days'] = $v; }
    audit('update', 'settings', null, null, $after);
    return ['saved' => true];
});
wr('settings.dbpass', function () {
    need('settings'); $pass = (string)in('db_pass', '');
    if ($pass === '') fail('Enter the new database password.');
    try { db_connect(cfg('DB_HOST', 'localhost'), cfg('DB_NAME'), cfg('DB_USER'), $pass); }
    catch (PDOException $e) { fail('The database did not accept this password. Change it in cPanel first, then enter the same password here.'); }
    $c = cfg(); $c['DB_PASS'] = $pass; write_cfg($c);
    audit('update', 'settings', null, null, ['db_password' => 'changed']);
    return ['saved' => true];
});
rd('logs.list', function () {
    need('logs'); $w = ['1=1']; $p = [];
    if ($e = s('entity', 40)) { $w[] = 'entity=?'; $p[] = $e; }
    if ($u = i('user_id')) { $w[] = 'user_id=?'; $p[] = $u; }
    if ($f = d('from')) { $w[] = 'at>=?'; $p[] = $f . ' 00:00:00'; }
    if ($t = d('to')) { $w[] = 'at<=?'; $p[] = $t . ' 23:59:59'; }
    $page = max(1, (int)in('page', 1)); $off = ($page - 1) * 100;
    return ['rows' => rows("SELECT id,at,user_name,ip,action,entity,entity_id,before_json,after_json FROM audit_logs WHERE " . implode(' AND ', $w) . " ORDER BY id DESC LIMIT 100 OFFSET $off", $p),
        'total' => (int)val("SELECT COUNT(*) FROM audit_logs WHERE " . implode(' AND ', $w), $p), 'page' => $page];
});
rd('logs.verify', function () {
    need('logs'); $prev = ''; $n = 0;
    $st = q("SELECT * FROM audit_logs ORDER BY id ASC");
    while ($r = $st->fetch()) {
        $n++;
        if ($r['prev_hash'] !== $prev || !hash_equals(audit_hash($r), $r['hash'])) return ['ok' => false, 'checked' => $n, 'broken_at' => (int)$r['id']];
        $prev = $r['hash'];
    }
    return ['ok' => true, 'checked' => $n];
});
