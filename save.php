<?php
header('Content-Type: application/json');

// Tentukan lokasi file JSON
$contentFile = __DIR__ . '/content.json';
$linksFile   = __DIR__ . '/links.json';

// Pastikan file ada, kalau belum buat file kosong array
if (!file_exists($contentFile)) {
    file_put_contents($contentFile, json_encode([], JSON_PRETTY_PRINT));
}
if (!file_exists($linksFile)) {
    file_put_contents($linksFile, json_encode([], JSON_PRETTY_PRINT));
}

// Jika request POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $type = isset($_POST['type']) ? $_POST['type'] : 'content';

    if ($type === 'link') {
        // Simpan data link sosial
        $name = trim($_POST['name'] ?? '');
        $url  = trim($_POST['url'] ?? '');

        if ($name && $url) {
            $data = json_decode(file_get_contents($linksFile), true);
            $data[] = [
                'name' => $name,
                'url'  => $url
            ];
            file_put_contents($linksFile, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
            echo json_encode(["status" => "success", "message" => "Link sosial berhasil disimpan"]);
            exit;
        } else {
            echo json_encode(["status" => "error", "message" => "Data link tidak lengkap"]);
            exit;
        }
    } else {
        // Simpan data konten
        $title       = trim($_POST['title'] ?? '');
        $image       = trim($_POST['image'] ?? '');
        $description = trim($_POST['description'] ?? '');
        $url         = trim($_POST['url'] ?? '');
        $utm_source  = trim($_POST['utm_source'] ?? '');
        $utm_medium  = trim($_POST['utm_medium'] ?? '');
        $utm_campaign= trim($_POST['utm_campaign'] ?? '');

        if ($title && $image && $description && $url) {
            $data = json_decode(file_get_contents($contentFile), true);
            $data[] = [
                'title'       => $title,
                'image'       => $image,
                'description' => $description,
                'url'         => $url,
                'utm_source'  => $utm_source,
                'utm_medium'  => $utm_medium,
                'utm_campaign'=> $utm_campaign
            ];
            file_put_contents($contentFile, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
            echo json_encode(["status" => "success", "message" => "Konten berhasil disimpan"]);
            exit;
        } else {
            echo json_encode(["status" => "error", "message" => "Data konten tidak lengkap"]);
            exit;
        }
    }
}

echo json_encode(["status" => "error", "message" => "Metode request tidak valid"]);
