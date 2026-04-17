<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

include "db.php";
// leer datos JSON
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
  http_response_code(400);
  echo json_encode(["error" => "Datos inválidos"]);
  exit;
}

// insertar producto
$sql = "INSERT INTO products (title, description, price, image, category_id, rating_rate, rating_count)
VALUES (?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
  "ssdsiid",
  $data["title"],
  $data["description"],
  $data["price"],
  $data["image"],
  $data["category_id"],
  $data["rating_rate"],
  $data["rating_count"]
);

if ($stmt->execute()) {
  http_response_code(201);
  echo json_encode(["message" => "Producto creado"]);
} else {
  http_response_code(500);
  echo json_encode(["error" => "Error al crear"]);
}
?>