# Gantt web

Gestor de planificación y seguimiento con persistencia PostgreSQL. El repositorio no contiene datos operativos ni credenciales. El plan se inicializa de forma privada en Neon. Configurar `DATABASE_URL` con un rol limitado al esquema `gantt_ciclo2` y `GANTT_PASSWORD` en Vercel. La aplicación requiere autenticación por contraseña compartida; no es un sistema multiusuario con identidad individual.
