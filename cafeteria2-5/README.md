# Cafetería (cafeteria2-5)

Este repositorio contiene la versión preparada para pruebas del sitio "Cafetería" en `cafeteria2-5`.

Resumen rápido
- Carpeta raíz: archivos públicos (index.php, style.css, script.js)
- `includes/` : conexión y helpers
- `procesos/` : endpoints AJAX / procesos (login, registro, CRUD, pedidos)
- `crud_productos.php` : interfaz administrativa simple

Credenciales de prueba (local)
- admin: usuario `acuña`
- email: `acuna@local`
- password: `acuña123`

Cómo ejecutar localmente (Windows PowerShell)
1. Abrir PowerShell como usuario normal.
2. Ir al directorio del proyecto:
```powershell
Set-Location 'C:\AppServ\www\cafeteria2-5'
```
3. Arrancar servidor PHP integrado (puerto 8001 recomendado):
```powershell
php -S localhost:8001
```
4. Abrir en el navegador: `http://localhost:8001`

Importar base de datos
- Importar `database.sql` en una base `IAC` local antes de usar (usar MySQL/MariaDB):
```powershell
# desde cmd.exe (redirección '<' funciona en cmd)
cmd.exe /c "mysql -u root -p IAC < C:\AppServ\www\cafeteria2-5\database.sql"
```

Notas de seguridad
- No subir credenciales ni la carpeta `assest/uploads` a un repositorio público.
- Considerar usar variables de entorno para credenciales DB en producción.

Siguientes pasos sugeridos
- Añadir tests automatizados y CI si querés publicar en un remote (GitHub/GitLab).
