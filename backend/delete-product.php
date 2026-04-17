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

$sql = "DELETE FROM products WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
  echo json_encode(["message" => "Producto eliminado"]);
} else {
  http_response_code(500);
  echo json_encode(["error" => "Error al eliminar"]);
}
?>