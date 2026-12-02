# HuertoHogar – Frontend

Tienda online de productos frescos del campo. Este proyecto es el frontend (React) y se comunica con el backend Spring Boot mediante una API REST.

## Sitio en producción

http://3.233.117.176

(Usa `http`, no `https`. El servidor solo tiene el puerto 80 abierto.)

## Repositorios

- Frontend: https://github.com/dannyhenry14/huertohogar-react
- Backend: https://github.com/dannyhenry14/backendHuertoHogar

## Tecnologías

- React 19 y Vite
- react-router-dom 7 (rutas)
- Bootstrap (estilos)
- Karma y Jasmine (pruebas)

## Cómo ejecutarlo en tu computador

Requisitos: Node.js y el backend corriendo en `http://localhost:8080`.

```bash
npm install
npm run dev
```

La dirección de la API sale de los archivos de entorno:

- `.env.development`: `VITE_API_URL=http://localhost:8080/api`
- `.env.production`: `VITE_API_URL=/api` (en el servidor, Nginx reenvía `/api/` al backend)

## Pruebas

```bash
npm test
```

Ejecuta las pruebas de Navbar, Carrito, Iniciar sesión, Crear usuario, Contacto y configuración.

## Compilar para producción

```bash
npm run build
```

Genera la carpeta `dist`, que Nginx sirve en el servidor.

## Cómo está organizado

- `src/servicios/api.js`: función única para hablar con la API. Agrega el token `Bearer` a cada petición.
- `src/contexto/AuthContext.jsx`: sesión del usuario. Se guarda en `localStorage` (clave `sesion`), sobrevive a recargar la página y renueva el token 2 minutos antes de vencer.
- `src/components/RutaProtegida.jsx`: bloquea rutas según el rol.
- `src/paginas/AdministrarProductos.jsx` y `src/components/FormularioProducto.jsx`: panel para crear, editar y eliminar productos (solo ADMIN).
- `src/pruebas/`: pruebas automáticas.

## Roles y acceso

- **Visitante:** ve productos y detalle, puede registrarse e iniciar sesión.
- **Cliente:** además tiene sesión y puede hacer pedidos.
- **Administrador (ADMIN):** además ve **Administrar** en el menú y accede a `/admin/productos`.

Para registrar un cliente de prueba usa la página **Crear usuario**. Las credenciales del administrador se entregan por separado.

## Limitaciones conocidas

- El token se guarda en `localStorage`, que es vulnerable a ataques XSS.
- Un token vencido no se puede renovar.
- Ocultar botones en React es solo experiencia de usuario. El permiso real lo valida el backend.
- El sitio usa `http`, sin certificado.