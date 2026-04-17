<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

include "db.php";

$id = $_GET["id"] ?? null;

if (!$id) {
  http_response_code(400);
  echo json_encode(["error" => "ID requerido"]);
  exit;
}

$sql = "SELECT p.*, c.name as category
        FROM products p
        JOIN categories c ON p.category_id = c.id
        WHERE p.id = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_assoc();

if (!$row) {
  http_response_code(404);
  echo json_encode(["error" => "Producto no encontrado"]);
  exit;
}

echo json_encode([
  "id" => (int)$row["id"],
  "title" => $row["title"],
  "description" => $row["description"],
  "price" => (float)$row["price"],
  "image" => $row["image"],
  "category" => $row["category"],
  "rating" => [
    "rate" => (float)$row["rating_rate"],
    "count" => (int)$row["rating_count"]
  ]
]);
?>