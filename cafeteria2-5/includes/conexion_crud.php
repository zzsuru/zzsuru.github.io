<?php
// Conexión reutilizando includes/conexion.php
// Este archivo existe para separar la intención del CRUD; simplemente incluye la conexión principal.
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}
include __DIR__ . '/conexion.php';

// $conexion ya proviene de conexion.php y helper ejecutarConsulta/ejecutarConsultaSimple están disponibles.
return;
