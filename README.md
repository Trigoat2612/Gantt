# Gantt web

Gestor de planificación y seguimiento con persistencia PostgreSQL. El repositorio no contiene datos operativos ni credenciales.

## Despliegue

- GitHub `main` activa el despliegue de Vercel.
- Configurar `DATABASE_URL` como variable sensible del servidor con el rol restringido `gantt_app` (esquema `gantt_ciclo2`). No incluir la URL en el repositorio ni en el frontend.
- No se requiere `GANTT_PASSWORD` ni `GANTT_ACCESS`. La aplicación abre directamente.

**Acceso:** sin protección externa, cualquier visitante puede consultar y modificar el plan. El control de revisión, las validaciones de negocio y la comprobación de origen no sustituyen autenticación. Si el contenido debe mantenerse privado, proteger el dominio y la API con Vercel Authentication u otro control externo sin contraseña propia de la aplicación.

El historial se conserva en Neon y los cambios usan control optimista de revisión.
