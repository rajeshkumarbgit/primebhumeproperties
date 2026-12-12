<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit;
}
$data = json_decode(file_get_contents('php://input', false, null, 0, 16384), true);
$entry = ['date' => gmdate('c')];
foreach (['name','phone','message','project'] as $key) {
    if (!is_string($data[$key] ?? null) || strlen($data[$key]) > 4000) {
        http_response_code(400);
        exit;
    }
    $entry[$key] = trim($data[$key]);
}
if (!$entry['name'] || !preg_match('/^([+]91)?[6-9][0-9]{9}$/D', $entry['phone'])) {
    http_response_code(400);
    exit;
}
$root = realpath($_SERVER['DOCUMENT_ROOT']);
if (!$root || dirname($root) === $root) {
    http_response_code(500);
    exit;
}
$dir = dirname($root).'/.primebhume-private';
umask(0077);
if (!is_dir($dir) && !@mkdir($dir, 0700) && !is_dir($dir)) {
    http_response_code(500);
    exit;
}
$line = json_encode($entry)."\n";
$written = @file_put_contents($dir.'/enquiries.jsonl', $line, FILE_APPEND | LOCK_EX);
http_response_code($written === strlen($line) ? 201 : 500);
