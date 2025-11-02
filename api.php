<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$city = isset($_GET['city']) ? $_GET['city'] : 'riga,latvia';
$apiUrl = "https://emo.lv/weather-api/forecast/?city=" . urlencode($city);

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

if (curl_errno($ch)) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch weather data: ' . curl_error($ch)]);
    curl_close($ch);
    exit;
}

curl_close($ch);

if ($httpCode !== 200) {
    http_response_code($httpCode);
    echo json_encode(['error' => 'API returned error code: ' . $httpCode]);
    exit;
}

echo $response;
?>
