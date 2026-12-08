# Gantt web

Gestor de planificación y seguimiento con persistencia PostgreSQL. El repositorio no contiene datos operativos ni credenciales.

## Despliegue sin contraseña de aplicación

1. Importar el repositorio a Vercel.
2. Activar **Vercel Authentication** con alcance **All Deployments** (incluido el dominio de producción). No habilitar excepciones de protección ni enlaces de acceso público. Verificar desde una ventana privada que tanto la página como /api/state exigen autenticación antes de continuar.
3. Configurar `DATABASE_URL` como variable sensible con un rol limitado al esquema `gantt_ciclo2`.
4. Solo después de verificar la protección, configurar `GANTT_ACCESS=vercel-protected` y desplegar. La variable es una confirmación administrativa, no autentica solicitudes por sí misma. Si se retira la protección, retirar esta variable y deshabilitar los despliegues anteriores con acceso a datos.

No se requiere GANTT_PASSWORD. La interfaz abre directamente con la sesión de Vercel. No existe gestión de identidad individual dentro de la aplicación. No usar el backend en despliegues públicos.

Documentación: https://vercel.com/docs/deployment-protection
