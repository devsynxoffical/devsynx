<?php
declare(strict_types=1);
/** DEVSYNX ERP JSON API. Single entry point: /erp/api/?r=resource.action */
define('ERP', 1);
define('ERP_ROOT', dirname(__DIR__));
require ERP_ROOT . '/app/lib.php';
require ERP_ROOT . '/app/schema.php';
require ERP_ROOT . '/app/ledger.php';

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('X-Frame-Options: DENY');

$R = [];
function rd(string $name, callable $fn): void { global $R; $R[$name] = ['r', $fn]; }
function wr(string $name, callable $fn): void { global $R; $R[$name] = ['w', $fn]; }

$IN = [];
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'POST') {
    if (str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) {
        $raw = (string)file_get_contents('php://input');
        if (strlen($raw) > 3000000) respond(['ok' => false, 'error' => 'Request is too large.'], 413);
        $j = json_decode($raw, true);
        $IN = is_array($j) ? $j : [];
    } else $IN = $_POST;
}
$IN = $IN + $_GET;

try {
    $r = (string)($_GET['r'] ?? '');
    foreach (['core', 'master', 'money', 'hr', 'reports'] as $f) require ERP_ROOT . "/app/h_$f.php";
    if (!isset($R[$r])) fail('Unknown action.', 404);
    [$mode, $fn] = $R[$r];
    if (!configured() && !in_array($r, ['boot', 'setup.run'], true)) fail('not_configured', 503);
    start_session();
    if ($mode === 'w') {
        if ($method !== 'POST') fail('Use POST.', 405);
        if ($r !== 'setup.run') csrf_check();
    }
    if (configured() && ($u = (!in_array($r, ['boot', 'setup.run', 'auth.login'], true) ? user() : null)) && $u['must_change']
        && !in_array($r, ['auth.password', 'auth.logout'], true)) fail('Change your password first.', 403);
    $out = ($mode === 'w' && !in_array($r, ['setup.run', 'auth.login'], true)) ? tx($fn) : $fn();
    respond(['ok' => true, 'data' => $out]);
} catch (ApiError $e) {
    respond(['ok' => false, 'error' => $e->getMessage()], $e->status);
} catch (Throwable $e) {
    error_log('ERP: ' . $e->getMessage() . ' @' . basename($e->getFile()) . ':' . $e->getLine());
    $dbg = getenv('ERP_DEBUG') ? ' [' . $e->getMessage() . ' @' . basename($e->getFile()) . ':' . $e->getLine() . ']' : '';
    respond(['ok' => false, 'error' => 'Something went wrong on the server. Nothing was saved.' . $dbg], 500);
}
