<?php
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}
include '../includes/conexion.php';

if ($_POST['action'] == 'login') {
    $email = escapar($_POST['email']);
    $password = $_POST['password'];
    
    $sql = "SELECT * FROM usuarios WHERE email = '$email'";
    $resultado = ejecutarConsulta($sql);
    
    if (!empty($resultado) && password_verify($password, $resultado[0]['password'])) {
        // No guardar ni devolver el password al cliente
        $safe_user = $resultado[0];
        if (isset($safe_user['password'])) {
            unset($safe_user['password']);
        }

        $_SESSION['usuario'] = $safe_user;
        echo json_encode(['success' => true, 'message' => 'Login exitoso', 'usuario' => $safe_user]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Credenciales incorrectas']);
    }
}
?>