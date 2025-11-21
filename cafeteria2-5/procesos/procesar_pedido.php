<?php
include '../includes/conexion.php';

$data = json_decode(file_get_contents('php://input'), true);
$cart = $data['cart'];
$usuario_id = $data['usuario_id'];

// Calcular total
$total = 0;
foreach ($cart as $item) {
    $total += $item['price'] * $item['quantity'];
}

// Insertar pedido
$sql = "INSERT INTO pedidos (usuario_id, total) VALUES (" . ($usuario_id ?: 'NULL') . ", $total)";
ejecutarConsultaSimple($sql);
$pedido_id = mysqli_insert_id($conexion);

// Insertar detalles del pedido
foreach ($cart as $item) {
    if (!isset($item['isPromotion'])) {
        $sql = "INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario) 
                VALUES ($pedido_id, {$item['id']}, {$item['quantity']}, {$item['price']})";
        ejecutarConsultaSimple($sql);
    }
}

echo json_encode(['success' => true, 'pedido_id' => $pedido_id]);
?>