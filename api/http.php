<?php
declare(strict_types=1);

function configure_session(): void {
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.cookie_httponly', '1');
    ini_set('session.cookie_samesite', 'Lax');
    session_name('learnsaathi_session');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off', 'httponly' => true, 'samesite' => 'Lax']);
}

function load_environment_file(): void {
    $file = dirname(__DIR__) . '/.env';
    if (!is_readable($file)) return;
    foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) continue;
        [$key, $value] = explode('=', $line, 2);
        $key = trim($key); $value = trim($value);
        if ($key === '' || getenv($key) !== false) continue;
        if (strlen($value) >= 2 && (($value[0] === '"' && str_ends_with($value, '"')) || ($value[0] === "'" && str_ends_with($value, "'")))) $value = substr($value, 1, -1);
        putenv($key . '=' . $value);
    }
}

function respond(array $payload, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function request_json(): array {
    $raw = file_get_contents('php://input');
    if ($raw === false || $raw === '') return [];
    if (strlen($raw) > 65536) respond(['error' => 'The request is too large.'], 413);
    $data = json_decode($raw, true);
    if (!is_array($data)) respond(['error' => 'Send a valid JSON request.'], 400);
    return $data;
}

function db(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $host = getenv('DB_HOST') ?: '127.0.0.1';
    $port = getenv('DB_PORT') ?: '3306';
    $name = getenv('DB_NAME') ?: '';
    $user = getenv('DB_USER') ?: '';
    $password = getenv('DB_PASSWORD') ?: '';
    if ($name === '' || $user === '') throw new RuntimeException('Database environment is not configured.');
    $pdo = new PDO("mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4", $user, $password, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]);
    return $pdo;
}

function clean_text(mixed $value, int $limit): string {
    if (!is_string($value)) return '';
    $value = trim(preg_replace('/\s+/u', ' ', strip_tags($value)) ?? '');
    return function_exists('mb_substr') ? mb_substr($value, 0, $limit, 'UTF-8') : (iconv_substr($value, 0, $limit, 'UTF-8') ?: '');
}

function require_csrf(): void {
    $token = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!isset($_SESSION['csrf']) || !is_string($token) || !hash_equals($_SESSION['csrf'], $token)) respond(['error' => 'Refresh the page and try again.'], 403);
}

function login_user(int $id): void {
    session_regenerate_id(true);
    $_SESSION['user_id'] = $id;
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
}

function current_user(): ?array {
    static $loaded = false; static $result = null;
    if ($loaded) return $result;
    $loaded = true;
    if (empty($_SESSION['user_id'])) return null;
    $query = db()->prepare("SELECT id,name,email,role,preferred_language FROM users WHERE id=? AND status='active' LIMIT 1");
    $query->execute([(int)$_SESSION['user_id']]);
    $result = $query->fetch() ?: null;
    return $result;
}

function require_auth(): array {
    $user = current_user();
    if (!$user) respond(['error' => 'Sign in to continue.'], 401);
    return $user;
}

function require_role(array $roles): array {
    $user = require_auth();
    if (!in_array($user['role'], $roles, true)) respond(['error' => 'You do not have permission to do that.'], 403);
    return $user;
}

function can_access_child(array $user, int $childId): bool {
    if ($user['role'] === 'admin') {
        $query = db()->prepare("SELECT 1 FROM children c JOIN consents consent ON consent.child_id=c.id WHERE c.id=? AND c.status='active' AND consent.revoked_at IS NULL LIMIT 1");
        $query->execute([$childId]);
        return (bool)$query->fetchColumn();
    }
    $table = $user['role'] === 'teacher' ? 'child_teachers' : 'child_guardians';
    $column = $user['role'] === 'teacher' ? 'teacher_user_id' : 'guardian_user_id';
    $query = db()->prepare("SELECT 1 FROM {$table} link JOIN children c ON c.id=link.child_id JOIN consents consent ON consent.child_id=c.id AND consent.revoked_at IS NULL WHERE link.child_id=? AND link.{$column}=? AND c.status='active' LIMIT 1");
    $query->execute([$childId, $user['id']]);
    return (bool)$query->fetchColumn();
}

function login_rate_key(string $email): string {
    $key = getenv('APP_KEY') ?: '';
    if (strlen($key) < 32) throw new RuntimeException('APP_KEY must contain at least 32 characters.');
    return hash_hmac('sha256', strtolower($email) . '|' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'), $key);
}
