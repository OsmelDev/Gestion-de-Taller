# Gestión Taller Electrónica - Frontend

Aplicación Next.js (App Router) para la gestión de un taller de electrónica: autenticación, panel administrativo, recepción, técnicos y tienda/ventas.

## Requisitos
- Node.js 18+ (LTS recomendado)
- npm

## Configuración rápida
1. Instalar dependencias  
   `npm install`
2. Variables de entorno  
   Copia `env.example` a `.env.local` y ajusta valores.
   - `NEXT_PUBLIC_API_URL`: URL base del API (ej. `http://localhost:3001`).
   - El backend debe emitir cookies httpOnly para las sesiones y puede devolver `accessToken` para consumo en cliente.
3. Ejecutar en desarrollo  
   `npm run dev`

## Scripts
- `npm run dev` – desarrollo
- `npm run build` – build de producción
- `npm run start` – servidor de producción
- `npm run lint` – linting

## Arquitectura
- `app/` páginas y layouts (App Router).
- `components/` UI y dialogs por dominio (dashboard, recepción, técnico, tienda).
- `hooks/` hooks de dominio y helpers de UI/error.
- `services/` llamadas HTTP a la API.
- `store/` Zustand stores.
- `lib/env.ts` validación de variables de entorno.
- `middleware.ts` protección de rutas según sesión.

## Autenticación
- Rutas públicas: `/` y `/auth`.
- Rutas protegidas: resto del dashboard/recepción/técnico/tienda.
- El middleware verifica cookie `access_token`; con token en público redirige a `/dashboard`, sin token en privadas redirige a `/auth`.
- El cliente HTTP (`intance/axios-intance.ts`) agrega `Authorization: Bearer <token>` desde `localStorage` y reintenta con `/auth/refresh` en 401. El backend debe emitir `access_token` como cookie httpOnly y/o `accessToken` en el cuerpo de login/refresh.

## Flujos principales
- Login: `services/auth.service` → guarda token si viene en la respuesta y setea usuario en Zustand.
- Panel admin: CRUD de usuarios y analíticas (`services/admin.services`).
- Recepción: alta/listado de clientes (`services/reception.services`).
- Técnico: registro y listado de trabajos (`services/tecnical.services`).
- Tienda/Ventas: catálogo y ventas (`services/product.services`, `services/ventas.services`).

## Despliegue
- Ajusta `NEXT_PUBLIC_API_URL` al endpoint público.
- Revisa `next.config.ts` para headers de seguridad y patrones de imágenes.
- Recomendado servir detrás de HTTPS para que las cookies httpOnly funcionen correctamente.
