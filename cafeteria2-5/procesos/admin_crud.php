<?php
session_start();
include '../includes/conexion.php';

header('Content-Type: application/json');

// Verificar permisos de administrador
if (!isset($_SESSION['usuario']) || $_SESSION['usuario']['tipo'] != 'admin') {
    echo json_encode(['success' => false, 'message' => 'Acceso no autorizado']);
    exit;
}

$action = $_GET['action'] ?? $_POST['action'] ?? '';

switch($action) {
    case 'delete_product':
        $id = (int)$_GET['id'];
        $sql = "DELETE FROM productos WHERE id = $id";
        if (ejecutarConsultaSimple($sql)) {
            echo json_encode(['success' => true, 'message' => 'Producto eliminado']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al eliminar']);
        }
        break;
        
    case 'update_order_status':
        $order_id = (int)$_GET['order_id'];
        $status = escapar($_GET['status']);
        $sql = "UPDATE pedidos SET estado = '$status' WHERE id = $order_id";
        if (ejecutarConsultaSimple($sql)) {
            echo json_encode(['success' => true, 'message' => 'Estado actualizado']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al actualizar']);
        }
        break;
        
    case 'add_product':
        // Implementar agregar producto
        break;
        
    case 'edit_product':
        // Implementar editar producto
        break;
        
    default:
        echo json_encode(['success' => false, 'message' => 'Acción no válida']);
}
?>