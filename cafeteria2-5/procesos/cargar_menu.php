<?php
include '../includes/conexion.php';

$categoria_id = $_GET['categoria_id'] ?? 1;
$productos = ejecutarConsulta("SELECT * FROM productos WHERE categoria_id = $categoria_id AND activo = 1");

header('Content-Type: application/json');
echo json_encode($productos);
?>