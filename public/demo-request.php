<?php
// Receives the "Book a demo" form (JSON) and emails it to the SaaSBeds team.
// Vite copies this file from public/ to the root of the build. It needs PHP on the server.

declare(strict_types=1);

const RECIPIENTS = ['thiya@weblook.com', 'viraj@weblook.com'];
const SENDER = 'noreply@saasbeds.com';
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

$now = new DateTimeImmutable('now', new DateTimeZone('Asia/Colombo'));
$body = "New demo request from saasbeds.com\n\n"
    . implode("\n", $lines) . "\n"
    . 'Interested in: ' . ($interests ? implode(', ', $interests) : 'Not selected') . "\n"
    . 'Sent: ' . $now->format('j F Y, H:i') . " (Sri Lanka time)\n\n"
    . "Reply to this email to answer the customer.\n";

$sent = mail(
    implode(', ', RECIPIENTS),
    'New demo request, ' . $now->format('j M Y H:i:s'),
    chunk_split(base64_encode($body)),
    [
        'From' => 'SaaSBeds website <' . SENDER . '>',
        'Reply-To' => $email,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=utf-8',
        'Content-Transfer-Encoding' => 'base64',
    ],
    '-f' . SENDER
);

if (!$sent) error_log('demo-request.php: the server did not accept the email');
reply($sent ? 200 : 502, $sent);
