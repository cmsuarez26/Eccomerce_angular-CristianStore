<?php
$conn = new mysqli("localhost", "root", "admin1234", "cristianstore");

if ($conn->connect_error) {
  die("Error de conexión: " . $conn->connect_error);
}
?>