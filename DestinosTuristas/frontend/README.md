# DestinosTuristas Frontend

Angular 17 app para gestionar Destinos, Turistas y Reservas.

## Requisitos
- Node.js 18+

## Configuración
- Edita `src/environments/environment.ts` y establece `BASE_URL` con el puerto real de tu API (ej: `http://localhost:5000`).

## Ejecutar
```powershell
npm start
```
Luego abre `http://localhost:4200/`.

## Tecnologías
- Angular 17 (standalone components)
- Bootstrap 5
- SweetAlert2

## Funcionalidades
- CRUD Destinos y Turistas contra API REST
- Reservas: creación simple con fallback localStorage si el endpoint `/api/reservas` no existe
