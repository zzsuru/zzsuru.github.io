<?php
// procesos/eliminar_producto.php
header('Content-Type: application/json');
include '../includes/conexion.php';
include '../includes/auth.php';

// Verificar permisos
if (!isAdmin()) { http_response_code(403); echo json_encode(['success'=>false,'message'=>'Acceso denegado']); exit; }

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if (!$id) { echo json_encode(['success'=>false,'message'=>'ID inválido']); exit; }

try {
    // Por seguridad, en vez de borrar físicamente podemos desactivar
    $stmt = mysqli_prepare($conexion, "DELETE FROM productos WHERE id = ?");
    if (!$stmt) throw new Exception('Prepare error: ' . mysqli_error($conexion));
    mysqli_stmt_bind_param($stmt, 'i', $id);
    if (!mysqli_stmt_execute($stmt)) throw new Exception('Execute error: ' . mysqli_stmt_error($stmt));
    mysqli_stmt_close($stmt);

    // Redirigir de vuelta a la lista si fue llamada desde navegador
    if (php_sapi_name() !== 'cli' && empty($_SERVER['HTTP_X_REQUESTED_WITH'])) {
        header('Location: /cafeteria2-5/crud_productos.php');
        exit;
    }

    echo json_encode(['success' => true, 'message' => 'Producto eliminado']);
} catch(Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
