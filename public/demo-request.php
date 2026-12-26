<?php
// Receives the "Book a demo" form (JSON) and emails it via authenticated SMTP.
// Vite copies this file from public/ to the root of the build. It needs PHP 8.1+ on the server.
// SMTP credentials live outside httpdocs in ../saasbeds-mail-config.php (never in Git).

declare(strict_types=1);

const RECIPIENTS = ['thiya@weblook.com', 'viraj@weblook.com', 'kavindu@eweblook.com', 'dev@weblook.com'];
const SENDER = 'support@saasbeds.com';
const MAX_PER_HOUR = 10; // per visitor

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function reply(int $status, bool $ok): never
{
    http_response_code($status);
    echo json_encode(['ok' => $ok]);
    exit;
}

function clean(mixed $value, int $max): string
{
    if (!is_string($value) && !is_int($value) && !is_float($value)) return '';
    $text = preg_replace('/[\p{C}\s]+/u', ' ', (string) $value) ?? '';
    $text = trim($text);
    return preg_match('/^.{0,' . $max . '}/us', $text, $m) ? trim($m[0]) : '';
}

function tooMany(): bool
{
    $ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '';
    $file = sys_get_temp_dir() . '/saasbeds-demo-' . hash('sha256', $ip . date('Y-m-d-H'));
    $count = (int) @file_get_contents($file);
    if ($count >= MAX_PER_HOUR) return true;
    @file_put_contents($file, (string) ($count + 1), LOCK_EX);
    return false;
}

function smtpRead($sock): array
{
    $lines = '';
    $code = 0;
    while (($line = fgets($sock, 515)) !== false) {
        $lines .= $line;
        if (preg_match('/^(\d{3})([ -])/', $line, $m)) {
            $code = (int) $m[1];
            if ($m[2] === ' ') break;
        }
    }
    return [$code, trim($lines)];
}

function smtpCmd($sock, string $cmd, array $expected): void
{
    fwrite($sock, $cmd . "\r\n");
    [$code, $resp] = smtpRead($sock);
    if (!in_array($code, $expected, true)) {
        throw new RuntimeException("SMTP error ($code): $resp");
    }
}

function sendSmtp(array $cfg, array $recipients, string $replyTo, string $subject, string $body): void
{
    $host = (string) ($cfg['host'] ?? '');
    $port = (int) ($cfg['port'] ?? 587);
    $secure = strtolower((string) ($cfg['secure'] ?? 'tls'));
    $user = (string) ($cfg['user'] ?? SENDER);
    $from = (string) ($cfg['from'] ?? ($user !== '' ? $user : SENDER));
    $pass = (string) ($cfg['pass'] ?? '');

    if ($host === '' || $user === '' || $pass === '') {
        throw new RuntimeException('SMTP config is incomplete');
    }

    $remote = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $sock = @stream_socket_client($remote, $errno, $errstr, 15);
    if (!$sock) {
        throw new RuntimeException("SMTP connect failed ($errno): $errstr");
    }
    stream_set_timeout($sock, 15);

    try {
        [$code, $resp] = smtpRead($sock);
        if ($code !== 220) throw new RuntimeException("SMTP greeting error ($code): $resp");

        $ehloHost = $_SERVER['SERVER_NAME'] ?? 'saasbeds.com';
        smtpCmd($sock, "EHLO $ehloHost", [250]);

        if ($secure === 'tls') {
            smtpCmd($sock, 'STARTTLS', [220]);
            if (!stream_socket_enable_crypto($sock, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('STARTTLS negotiation failed');
            }
            smtpCmd($sock, "EHLO $ehloHost", [250]);
        }

        smtpCmd($sock, 'AUTH LOGIN', [334]);
        smtpCmd($sock, base64_encode($user), [334]);
        smtpCmd($sock, base64_encode($pass), [235]);

        smtpCmd($sock, 'MAIL FROM:<' . $from . '>', [250]);
        foreach ($recipients as $rcpt) {
            smtpCmd($sock, 'RCPT TO:<' . $rcpt . '>', [250, 251]);
        }

        smtpCmd($sock, 'DATA', [354]);

        $encodedBody = rtrim(chunk_split(base64_encode($body), 76, "\r\n"));
        $headers = [
            'Date: ' . date(DATE_RFC2822),
            'From: SaaSBeds website <' . $from . '>',
            'To: ' . implode(', ', $recipients),
            'Reply-To: ' . $replyTo,
            'Subject: ' . $subject,
            'Message-ID: <' . bin2hex(random_bytes(12)) . '@saasbeds.com>',
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=utf-8',
            'Content-Transfer-Encoding: base64',
        ];
        $message = implode("\r\n", $headers) . "\r\n\r\n" . $encodedBody;
        $message = preg_replace('/^\./m', '..', $message);

        fwrite($sock, $message . "\r\n.\r\n");
        [$code, $resp] = smtpRead($sock);
        if ($code !== 250) throw new RuntimeException("SMTP DATA error ($code): $resp");

        @fwrite($sock, "QUIT\r\n");
    } finally {
        fclose($sock);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, false);
}
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) reply(415, false);

$raw = (string) file_get_contents('php://input', false, null, 0, 10001);
if (strlen($raw) > 10000) reply(413, false);
$data = json_decode($raw, true);
if (!is_array($data)) reply(400, false);

// Hidden field that people never see. Only bots fill it in.
if (clean($data['extra'] ?? '', 100) !== '') reply(200, true);

$labels = [
    'name' => 'Name', 'property' => 'Property', 'type' => 'Property type',
    'rooms' => 'Rooms', 'city' => 'City', 'phone' => 'Phone', 'email' => 'Email',
];
$lines = [];
foreach ($labels as $key => $label) {
    $value = clean($data[$key] ?? '', 150);
    if ($value === '') reply(422, false);
    $lines[$key] = $label . ': ' . $value;
}
$email = clean($data['email'], 150);
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || ($data['agree'] ?? false) !== true) reply(422, false);

$interests = is_array($data['interests'] ?? null) ? array_slice($data['interests'], 0, 10) : [];
$interests = array_filter(array_map(fn ($item) => clean($item, 60), $interests));

if (tooMany()) reply(429, false);

$configPath = dirname(__DIR__) . '/saasbeds-mail-config.php';
$smtpConfig = is_file($configPath) ? require $configPath : [
    'host' => getenv('SAASBEDS_SMTP_HOST') ?: '',
    'port' => (int) (getenv('SAASBEDS_SMTP_PORT') ?: 587),
    'secure' => getenv('SAASBEDS_SMTP_SECURE') ?: 'tls',
    'user' => getenv('SAASBEDS_SMTP_USER') ?: SENDER,
    'pass' => getenv('SAASBEDS_SMTP_PASS') ?: '',
];

$now = new DateTimeImmutable('now', new DateTimeZone('Asia/Colombo'));
$body = "New demo request from saasbeds.com\n\n"
    . implode("\n", $lines) . "\n"
    . 'Interested in: ' . ($interests ? implode(', ', $interests) : 'Not selected') . "\n"
    . 'Sent: ' . $now->format('j F Y, H:i') . " (Sri Lanka time)\n\n"
    . "Reply to this email to answer the customer.\n";

try {
    sendSmtp(
        is_array($smtpConfig) ? $smtpConfig : [],
        RECIPIENTS,
        $email,
        'New demo request, ' . $now->format('j M Y H:i:s'),
        $body
    );
    reply(200, true);
} catch (Throwable $e) {
    error_log('demo-request.php: ' . $e->getMessage());
    reply(502, false);
}
