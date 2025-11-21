<?php
session_start();
include 'includes/conexion.php';

// Verificar si es admin
if (!isset($_SESSION['usuario']) || $_SESSION['usuario']['tipo'] != 'admin') {
    header('Location: index.php');
    exit;
}

// Obtener datos para mostrar
$productos = ejecutarConsulta("SELECT p.*, c.nombre as categoria_nombre 
                              FROM productos p 
                              LEFT JOIN categorias c ON p.categoria_id = c.id");
$usuarios = ejecutarConsulta("SELECT * FROM usuarios");
$pedidos = ejecutarConsulta("SELECT p.*, u.nombre as usuario_nombre 
                            FROM pedidos p 
                            LEFT JOIN usuarios u ON p.usuario_id = u.id");
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Panel de Administración</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .admin-container { max-width: 1200px; margin: 0 auto; padding: 2rem; }
        .admin-section { margin: 2rem 0; }
        .crud-table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
        .crud-table th, .crud-table td { border: 1px solid #ddd; padding: 0.5rem; text-align: left; }
        .crud-table th { background: #8B4513; color: white; }
        .action-btn { padding: 0.3rem 0.8rem; margin: 0.2rem; border: none; border-radius: 3px; cursor: pointer; }
        .edit-btn { background: #3388ff; color: white; }
        .delete-btn { background: #ff4444; color: white; }
        .add-btn { background: #2E8B57; color: white; padding: 0.5rem 1rem; }
    </style>
</head>
<body>
    <header class="header">
        <nav class="nav">
            <div class="logo">
                <h1>⚙️ Panel de Administración</h1>
            </div>
            <ul class="nav-menu">
                <li><a href="index.php">Volver al Sitio</a></li>
                <li><a href="#" onclick="logoutUser()">Cerrar Sesión</a></li>
            </ul>
        </nav>
    </header>

    <div class="admin-container">
        <h1>Gestión del Sistema</h1>
        
        <!-- Gestión de Productos -->
        <div class="admin-section">
            <h2>Productos <button class="add-btn" onclick="showProductModal()">+ Agregar Producto</button></h2>
            <table class="crud-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Categoría</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach($productos as $producto): ?>
                    <tr>
                        <td><?php echo $producto['id']; ?></td>
                        <td><?php echo htmlspecialchars($producto['nombre']); ?></td>
                        <td>$<?php echo number_format($producto['precio'], 0, ',', '.'); ?></td>
                        <td><?php echo htmlspecialchars($producto['categoria_nombre']); ?></td>
                        <td><?php echo $producto['activo'] ? 'Activo' : 'Inactivo'; ?></td>
                        <td>
                            <button class="action-btn edit-btn" onclick="editProduct(<?php echo $producto['id']; ?>)">Editar</button>
                            <button class="action-btn delete-btn" onclick="deleteProduct(<?php echo $producto['id']; ?>)">Eliminar</button>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>

        <!-- Gestión de Usuarios -->
        <div class="admin-section">
            <h2>Usuarios</h2>
            <table class="crud-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Tipo</th>
                        <th>Fecha Registro</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach($usuarios as $usuario): ?>
                    <tr>
                        <td><?php echo $usuario['id']; ?></td>
                        <td><?php echo htmlspecialchars($usuario['nombre']); ?></td>
                        <td><?php echo htmlspecialchars($usuario['email']); ?></td>
                        <td><?php echo $usuario['tipo']; ?></td>
                        <td><?php echo $usuario['fecha_registro']; ?></td>
                        <td>
                            <button class="action-btn edit-btn" onclick="editUser(<?php echo $usuario['id']; ?>)">Editar</button>
                            <button class="action-btn delete-btn" onclick="deleteUser(<?php echo $usuario['id']; ?>)">Eliminar</button>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>

        <!-- Gestión de Pedidos -->
        <div class="admin-section">
            <h2>Pedidos</h2>
            <table class="crud-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Usuario</th>
                        <th>Total</th>
                        <th>Estado</th>
                        <th>Fecha</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach($pedidos as $pedido): ?>
                    <tr>
                        <td><?php echo $pedido['id']; ?></td>
                        <td><?php echo htmlspecialchars($pedido['usuario_nombre'] ?? 'Cliente no registrado'); ?></td>
                        <td>$<?php echo number_format($pedido['total'], 0, ',', '.'); ?></td>
                        <td>
                            <select onchange="updateOrderStatus(<?php echo $pedido['id']; ?>, this.value)">
                                <option value="pendiente" <?php echo $pedido['estado'] == 'pendiente' ? 'selected' : ''; ?>>Pendiente</option>
                                <option value="confirmado" <?php echo $pedido['estado'] == 'confirmado' ? 'selected' : ''; ?>>Confirmado</option>
                                <option value="preparando" <?php echo $pedido['estado'] == 'preparando' ? 'selected' : ''; ?>>Preparando</option>
                                <option value="listo" <?php echo $pedido['estado'] == 'listo' ? 'selected' : ''; ?>>Listo</option>
                                <option value="entregado" <?php echo $pedido['estado'] == 'entregado' ? 'selected' : ''; ?>>Entregado</option>
                            </select>
                        </td>
                        <td><?php echo $pedido['fecha_pedido']; ?></td>
                        <td>
                            <button class="action-btn edit-btn" onclick="viewOrderDetails(<?php echo $pedido['id']; ?>)">Ver Detalles</button>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    </div>

    <script src="script.js"></script>
    <script>
    function showProductModal() {
        // Implementar modal para agregar producto
        alert('Funcionalidad para agregar producto - Implementar modal similar a los existentes');
    }
    
    function editProduct(id) {
        // Implementar edición de producto
        alert('Editar producto ID: ' + id);
    }
    
    function deleteProduct(id) {
        if (confirm('¿Está seguro de eliminar este producto?')) {
            fetch(`procesos/admin_crud.php?action=delete_product&id=${id}`)
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        location.reload();
                    } else {
                        alert('Error al eliminar producto');
                    }
                });
        }
    }
    
    function updateOrderStatus(orderId, newStatus) {
        fetch(`procesos/admin_crud.php?action=update_order_status&order_id=${orderId}&status=${newStatus}`)
            .then(response => response.json())
            .then(data => {
                if (!data.success) {
                    alert('Error al actualizar estado');
                }
            });
    }
    </script>
</body>
</html>