<?php
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}
include '../includes/conexion.php';

if ($_POST['action'] == 'registro') {
    $nombre = escapar($_POST['nombre']);
    $email = escapar($_POST['email']);
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $telefono = escapar($_POST['telefono']);
    
    try {
        // Verificar si el email ya existe
        $check_sql = "SELECT id FROM usuarios WHERE email = '$email'";
        $existe = ejecutarConsulta($check_sql);
        
        if (!empty($existe)) {
            echo json_encode(['success' => false, 'message' => 'El email ya está registrado']);
            exit;
        }
        
        // Insertar nuevo usuario
        $sql = "INSERT INTO usuarios (nombre, email, password, telefono) 
                VALUES ('$nombre', '$email', '$password', '$telefono')";
        ejecutarConsultaSimple($sql);
        
        // Obtener el usuario recién creado
        $usuario_sql = "SELECT * FROM usuarios WHERE email = '$email'";
        $usuario = ejecutarConsulta($usuario_sql);

        // No guardar ni devolver el password al cliente
        $safe_user = $usuario[0];
        if (isset($safe_user['password'])) {
            unset($safe_user['password']);
        }

        // Guardar usuario seguro en sesión
        $_SESSION['usuario'] = $safe_user;
        
        echo json_encode(['success' => true, 'message' => 'Registro exitoso', 'usuario' => $safe_user]);
    } catch(Exception $e) {
        echo json_encode(['success' => false, 'message' => 'Error en el registro: ' . $e->getMessage()]);
    }
}
?>