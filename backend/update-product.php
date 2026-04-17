<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Manejo de preflight (CORS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit();
}

include "db.php";

// Leer JSON del body
$data = json_decode(file_get_contents("php://input"), true);

// Validar ID
$id = $data["id"] ?? null;

if (!$id) {
  http_response_code(400);
  echo json_encode(["error" => "ID requerido"]);
  exit;
}

// Validar campos mínimos
if (
  !isset($data["title"]) ||
  !isset($data["description"]) ||
  !isset($data["price"]) ||
  !isset($data["image"]) ||
  !isset($data["category_id"]) ||
  !isset($data["rating_rate"]) ||
  !isset($data["rating_count"])
) {
  http_response_code(400);
  echo json_encode(["error" => "Faltan campos obligatorios"]);
  exit;
}

// SQL completo
$sql = "UPDATE products 
SET title=?, description=?, price=?, image=?, category_id=?, rating_rate=?, rating_count=? 
WHERE id=?";

$stmt = $conn->prepare($sql);

// Verificar prepare
if (!$stmt) {
  http_response_code(500);
  echo json_encode([
    "error" => "Error en prepare",
    "detalle" => $conn->error
  ]);
  exit;
}

// Bind de parámetros
$stmt->bind_param(
  "ssdsiddi",
  $data["title"],
  $data["description"],
  $data["price"],
  $data["image"],
  $data["category_id"],
  $data["rating_rate"],
  $data["rating_count"],
  $id
);

// Ejecutar
if ($stmt->execute()) {
  echo json_encode([
    "message" => "Producto actualizado correctamente"
  ]);
} else {
  http_response_code(500);
  echo json_encode([
    "error" => "Error al actualizar",
    "detalle" => $stmt->error
  ]);
}

$stmt->close();
$conn->close();
?>