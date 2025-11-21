<?php
// Página administrativa simple para CRUD de productos
include 'includes/conexion.php';
include 'includes/auth.php';

// Requerir admin
requireAdmin();

$categorias = ejecutarConsulta("SELECT id, nombre FROM categorias");
$productos = ejecutarConsulta("SELECT * FROM productos ORDER BY id DESC");
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Admin - CRUD Productos</title>
    <link rel="stylesheet" href="style_crud.css">
</head>
<body>
    <div class="container">
        <h1>Administrar Productos</h1>

        <section class="form-section">
            <h2>Crear / Editar Producto</h2>
            <form action="procesos/guardar_producto.php" method="post" enctype="multipart/form-data">
                <input type="hidden" name="id" value="">
                <label>Nombre<br><input type="text" name="nombre" required></label>
                <label>Descripción<br><textarea name="descripcion"></textarea></label>
                <label>Precio<br><input type="number" name="precio" step="0.01" required></label>
                <label>Categoría<br>
                    <select name="categoria_id">
                        <option value="">-- Seleccione --</option>
                        <?php foreach($categorias as $c): ?>
                            <option value="<?php echo $c['id']; ?>"><?php echo htmlspecialchars($c['nombre']); ?></option>
                        <?php endforeach; ?>
                    </select>
                </label>
                <label>Imagen (opcional)<br><input type="file" name="imagen"></label>
                <label>Activo <input type="checkbox" name="activo" value="1" checked></label>
                <button type="submit">Guardar</button>
            </form>
        </section>

        <section class="list-section">
            <h2>Productos</h2>
            <table>
                <thead><tr><th>ID</th><th>Nombre</th><th>Precio</th><th>Categoría</th><th>Acciones</th></tr></thead>
                <tbody>
                <?php foreach($productos as $p): ?>
                    <tr>
                        <td><?php echo $p['id']; ?></td>
                        <td><?php echo htmlspecialchars($p['nombre']); ?></td>
                        <td>$<?php echo number_format($p['precio'], 0, ',', '.'); ?></td>
                        <td><?php echo $p['categoria_id']; ?></td>
                        <td>
                            <a href="procesos/obtener_producto.php?id=<?php echo $p['id']; ?>">Ver</a>
                            <a href="#" onclick="editProduct(<?php echo $p['id']; ?>)">Editar</a>
                            <a href="procesos/eliminar_producto.php?id=<?php echo $p['id']; ?>" onclick="return confirm('Eliminar?')">Eliminar</a>
                        </td>
                    </tr>
                <?php endforeach; ?>
                </tbody>
            </table>
        </section>
    </div>

    <script>
        function editProduct(id) {
            // simple redirect to obtener endpoint that returns JSON -> open in new tab where developer can copy values
            window.open('procesos/obtener_producto.php?id=' + id, '_blank');
        }
    </script>
</body>
</html>
