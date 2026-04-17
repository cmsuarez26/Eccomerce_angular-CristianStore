<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

include "db.php";

$method = $_SERVER['REQUEST_METHOD'];

// GET - obtener todos los productos en wishlist
if ($method === 'GET') {
  $sql = "SELECT w.id, w.added_at, p.id as product_id, p.title, p.price, p.image, p.description,
                 c.name as category, p.rating_rate, p.rating_count
          FROM wishlist w
          JOIN products p ON w.product_id = p.id
          JOIN categories c ON p.category_id = c.id
          ORDER BY w.added_at DESC";

  $result = $conn->query($sql);
  $items = [];

  while ($row = $result->fetch_assoc()) {
    $items[] = [
      "wishlist_id" => (int)$row["id"],
      "added_at" => $row["added_at"],
      "product" => [
        "id" => (int)$row["product_id"],
        "title" => $row["title"],
        "price" => (float)$row["price"],
        "image" => $row["image"],
        "description" => $row["description"],
        "category" => $row["category"],
        "rating" => [
          "rate" => (float)$row["rating_rate"],
          "count" => (int)$row["rating_count"]
        ]
      ]
    ];
  }

  echo json_encode($items);
}

// POST - agregar producto a wishlist
if ($method === 'POST') {
  $data = json_decode(file_get_contents("php://input"), true);
  $product_id = $data["product_id"] ?? null;

  if (!$product_id) {
    http_response_code(400);
    echo json_encode(["error" => "product_id requerido"]);
    exit;
  }

  // verificar si ya existe
  $check = $conn->prepare("SELECT id FROM wishlist WHERE product_id = ?");
  $check->bind_param("i", $product_id);
  $check->execute();
  $check->store_result();

  if ($check->num_rows > 0) {
    http_response_code(400);
    echo json_encode(["error" => "El producto ya está en favoritos"]);
    exit;
  }

  $stmt = $conn->prepare("INSERT INTO wishlist (product_id) VALUES (?)");
  $stmt->bind_param("i", $product_id);

  if ($stmt->execute()) {
    http_response_code(201);
    echo json_encode(["message" => "Agregado a favoritos"]);
  } else {
    http_response_code(500);
    echo json_encode(["error" => "Error al agregar"]);
  }
}

// DELETE - eliminar de wishlist por product_id
if ($method === 'DELETE') {
  $product_id = $_GET["product_id"] ?? null;

  if (!$product_id) {
    http_response_code(400);
    echo json_encode(["error" => "product_id requerido"]);
    exit;
  }

  $stmt = $conn->prepare("DELETE FROM wishlist WHERE product_id = ?");
  $stmt->bind_param("i", $product_id);

  if ($stmt->execute()) {
    echo json_encode(["message" => "Eliminado de favoritos"]);
  } else {
    http_response_code(500);
    echo json_encode(["error" => "Error al eliminar"]);
  }
}
?>