<?php
// procesos/obtener_producto.php
header('Content-Type: application/json');
include '../includes/conexion.php';
include '../includes/auth.php';

// Verificar permisos
if (!isAdmin()) { http_response_code(403); echo json_encode(['success'=>false,'message'=>'Acceso denegado']); exit; }

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if (!$id) { echo json_encode(['success'=>false,'message'=>'ID inválido']); exit; }

$sql = "SELECT * FROM productos WHERE id = $id";
$res = ejecutarConsulta($sql);
if (empty($res)) {
    echo json_encode(['success'=>false,'message'=>'Producto no encontrado']);
} else {
    $prod = $res[0];
    if (isset($prod['password'])) unset($prod['password']);
    echo json_encode(['success'=>true,'producto'=>$prod]);
}
