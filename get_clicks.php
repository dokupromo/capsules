<?php
$lines = file('clicks.log', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
$clicks = [];

foreach ($lines as $line) {
    $json = json_decode($line, true);
    if ($json) $clicks[] = $json;
}

header('Content-Type: application/json');
echo json_encode($clicks);
?>
