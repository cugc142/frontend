# API de Gestión de Expedientes e Indicios (Express + TypeScript + SQL Server)

Cumple los contratos del enunciado del frontend (login con JWT, CRUD de expedientes e indicios, cambio de estado por coordinador, activar/desactivar).

## Requisitos
- Node.js 18+
- SQL Server (local o contenedor)
- Crear base `expedientesdb` o ajustar `DB_NAME` en `.env`

## Configuración
1. Copia `.env.example` a `.env` y ajusta credenciales de SQL Server.
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Crea tablas ejecutando `sql/schema.sql` en tu SQL Server (SSMS o Azure Data Studio).
4. (Opcional) Carga usuarios demo:
   ```bash
   npm run seed
   ```

## Ejecutar
```bash
npm run dev
# API en http://localhost:4000  (Swagger mínimo en /docs)
```

## Endpoints principales
- **POST /auth/login** → `{ token, user }`
- **POST /usuarios** → crear usuario (semilla)
- **GET /expedientes** (auth) → `?pagina=&pageSize=&q=&estado=`
- **GET /expedientes/:id** (auth)
- **POST /expedientes** (auth, técnico) → `{ codigo, descripcion }`
- **PUT /expedientes/:id** (auth, dueño o coordinador)
- **PATCH /expedientes/:id/estado** (auth, coordinador) → `{ estado, justificacion }`
- **PATCH /expedientes/:id/activo** (auth) → `{ activo }`
- **GET /expedientes/:id/indicios** (auth)
- **POST /expedientes/:id/indicios** (auth, dueño) → `{ descripcion, peso, color, tamano }`
- **PUT /indicios/:id** (auth, dueño)
- **PATCH /indicios/:id/activo** (auth) → `{ activo }`

## Notas de seguridad
- Las rutas están protegidas con JWT y control de rol (middleware).
- No expongas secretos; usa `.env`.
- Manejo de errores y validación con Zod.
