<?php
// includes/auth.php
// Helpers mínimos para control de acceso (admin)
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}

function isAdmin() {
    return isset($_SESSION['usuario']) && isset($_SESSION['usuario']['tipo']) && $_SESSION['usuario']['tipo'] === 'admin';
}

function requireAdmin() {
    if (!isAdmin()) {
        // Si es llamada desde navegador, redirigir o mostrar 403
        if (php_sapi_name() !== 'cli') {
            http_response_code(403);
            echo json_encode(['success' => false, 'message' => 'Acceso denegado: se requiere rol admin']);
            exit;
        } else {
            throw new Exception('Acceso denegado: se requiere rol admin');
        }
    }
}
