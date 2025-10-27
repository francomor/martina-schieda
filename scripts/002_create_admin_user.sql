-- Este script te ayudará a configurar el acceso de administrador
-- Después de ejecutar este script, podrás usar el email configurado para acceder al panel admin

-- Nota: El usuario debe registrarse primero a través de Supabase Auth
-- Puedes hacerlo de dos formas:

-- OPCIÓN 1: Crear el usuario directamente desde el panel de Supabase
-- 1. Ve a tu proyecto en Supabase Dashboard
-- 2. Ve a Authentication > Users
-- 3. Click en "Add user" 
-- 4. Ingresa: lic.martinaschieda@gmail.com y una contraseña segura
-- 5. El usuario será creado y podrás usarlo para login

-- OPCIÓN 2: Usar la función de Supabase para crear un usuario admin
-- (Ejecuta esto en el SQL Editor de Supabase después de crear el usuario manualmente)

-- Para verificar que el usuario existe:
-- SELECT * FROM auth.users WHERE email = 'lic.martinaschieda@gmail.com';
