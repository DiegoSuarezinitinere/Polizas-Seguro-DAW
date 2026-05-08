# Gestión de Pólizas de Seguro

Actividad individual – 2ª evaluación – Diseño Web en Entorno Cliente
2º DAW – CIFP Avilés

## Descripción

Aplicación web para gestionar pólizas de seguro de automóvil. Frontend en
React (con Vite) y backend en Node.js + Express. Los datos se guardan en
un fichero JSON.

## Estructura

- `backend/` – Servidor Express con los endpoints REST.
- `frontend/` – Aplicación React.

## Cómo arrancarlo

### 1. Backend

```bash
cd backend
npm install
npm start
```

Se queda escuchando en http://localhost:3001

### 2. Frontend (en otra terminal)

```bash
cd frontend
npm install
npm run dev
```

Se abre en http://localhost:5173

## Endpoints REST del backend

- `GET /polizas` – Listado de todas las pólizas.
- `GET /polizas/:id_poliza` – Detalle de una póliza.
- `POST /polizas` – Alta de póliza.
- `PUT /polizas/` – Modificación.
- `DELETE /polizas/:id_poliza` – Eliminación.
- `GET /estadisticas` – Estadísticas filtradas.
