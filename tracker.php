<?php
date_default_timezone_set('Asia/Jakarta');  // Set timezone ke WIB

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $link = $_POST['link'] ?? '';
    if ($link) {
        $data = [
            'link' => $link,
            'time' => date('Y-m-d H:i:s')
        ];
        file_put_contents('clicks.log', json_encode($data) . PHP_EOL, FILE_APPEND);
        echo json_encode(['status' => 'success']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'No link']);
    }
}
?>
