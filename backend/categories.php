<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

include "db.php";

$sql = "SELECT name FROM categories ORDER BY name ASC";
$result = $conn->query($sql);

$categories = [];
while ($row = $result->fetch_assoc()) {
  $categories[] = $row["name"];
}

echo json_encode($categories);
?>