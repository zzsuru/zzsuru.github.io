<?php
// procesos/guardar_producto.php
header('Content-Type: application/json');
include '../includes/conexion.php';
include '../includes/auth.php';

// Verificar permisos
if (!isAdmin()) { http_response_code(403); echo json_encode(['success'=>false,'message'=>'Acceso denegado']); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
    exit;
}

$nombre = isset($_POST['nombre']) ? escapar($_POST['nombre']) : '';
$descripcion = isset($_POST['descripcion']) ? escapar($_POST['descripcion']) : '';
$precio = isset($_POST['precio']) ? (float)$_POST['precio'] : 0;
$categoria_id = isset($_POST['categoria_id']) && $_POST['categoria_id'] !== '' ? (int)$_POST['categoria_id'] : null;
$activo = isset($_POST['activo']) && $_POST['activo'] == '1' ? 1 : 0;

// Manejo simple de imagen
$imagen_path = null;
if (isset($_FILES['imagen']) && $_FILES['imagen']['error'] === UPLOAD_ERR_OK) {
    $uploadDir = __DIR__ . '/../assest/uploads/';
    if (!is_dir($uploadDir)) mkdir($uploadDir, 0755, true);
    $ext = pathinfo($_FILES['imagen']['name'], PATHINFO_EXTENSION);
    $filename = 'prod_' . time() . '_' . bin2hex(random_bytes(4)) . '.' . $ext;
    $dest = $uploadDir . $filename;
    if (move_uploaded_file($_FILES['imagen']['tmp_name'], $dest)) {
        $imagen_path = 'assest/uploads/' . $filename;
    }
}

try {
    $stmt = mysqli_prepare($conexion, "INSERT INTO productos (nombre, descripcion, precio, categoria_id, imagen, activo) VALUES (?, ?, ?, ?, ?, ?)");
    if (!$stmt) throw new Exception('Prepare error: ' . mysqli_error($conexion));
    mysqli_stmt_bind_param($stmt, 'ssdiis', $nombre, $descripcion, $precio, $categoria_id, $imagen_path, $activo);
    if (!mysqli_stmt_execute($stmt)) throw new Exception('Execute error: ' . mysqli_stmt_error($stmt));
    $id = mysqli_insert_id($conexion);
    mysqli_stmt_close($stmt);

    echo json_encode(['success' => true, 'message' => 'Producto guardado', 'id' => $id]);
} catch(Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
