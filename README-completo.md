Proyecto completo — Backend + Frontend
====================================

Estructura incluida:
- backend/   -> API (TypeScript + Express + SQL Server)
- frontend/  -> SPA (React + Vite + TypeScript)

Instrucciones rápidas (en 2 terminales separadas):

1) Backend
-----------
cd backend
cp .env.example .env    # y ajusta las credenciales de SQL Server si es necesario
npm install
# Crear esquema en SQL Server: ejecutar sql/schema.sql en tu SSMS/Azure Data Studio
npm run seed   # opcional: crea usuarios demo
npm run dev    # arranca servidor en http://localhost:4000

2) Frontend
-----------
cd frontend
cp .env.example .env    # revisa VITE_API_BASE_URL si tu backend no está en localhost:4000
npm install
npm run dev   # arranca SPA (Vite)

Notas
-----
- Asegúrate de tener Node.js 18+ y SQL Server accesible.
- El backend usa mssql y requiere ejecutar sql/schema.sql para crear tablas.
- Usuarios demo: tecnico@demo.com / demo123  | coordinador@demo.com / demo123
