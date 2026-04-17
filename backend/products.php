<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

include "db.php";

$sql = "SELECT p.*, c.name as category
        FROM products p
        JOIN categories c ON p.category_id = c.id";

$result = $conn->query($sql);

$products = [];

while ($row = $result->fetch_assoc()) {
  $products[] = [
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
  ];
}

echo json_encode($products);
?>