<?php
session_start();
include '../includes/conexion.php';

if ($_POST['action'] == 'reserva') {
    $nombre = escapar($_POST['nombre']);
    $email = escapar($_POST['email']);
    $telefono = escapar($_POST['telefono']);
    $fecha = escapar($_POST['fecha']);
    $hora = escapar($_POST['hora']);
    $personas = (int)$_POST['personas'];
    $comentarios = escapar($_POST['comentarios']);
    $usuario_id = isset($_SESSION['usuario']) ? $_SESSION['usuario']['id'] : 'NULL';
    
    try {
        $sql = "INSERT INTO reservas (usuario_id, nombre_cliente, email, telefono, fecha_reserva, hora, personas, comentarios) 
                VALUES ($usuario_id, '$nombre', '$email', '$telefono', '$fecha', '$hora', $personas, '$comentarios')";
        
        ejecutarConsultaSimple($sql);
        
        echo json_encode(['success' => true, 'message' => 'Reserva realizada con éxito. Te esperamos!']);
    } catch(Exception $e) {
        echo json_encode(['success' => false, 'message' => 'Error al procesar la reserva: ' . $e->getMessage()]);
    }
}
?>