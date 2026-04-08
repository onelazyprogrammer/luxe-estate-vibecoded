# Luxe Estate

Aplicación inmobiliaria premium construida con **Next.js 16**, **Tailwind CSS 4** y **Supabase**.

> Este proyecto fue desarrollado íntegramente mediante **vibe coding con Antigravity**, siguiendo el tutorial de [DevTalles](https://devtalles.com). No se escribió prácticamente código a mano: las instrucciones, guías de diseño y referencias visuales en la carpeta `antigravity/` fueron la fuente de verdad que el modelo utilizó para construir la aplicación.

---

## ¿Qué hace?

Luxe Estate es un marketplace de bienes raíces de lujo con las siguientes funcionalidades:

- **Catálogo de propiedades** con búsqueda, filtros por tipo y paginación.
- **Detalle de propiedad** con galería de imágenes y mapa interactivo (Leaflet) para ver y seleccionar la ubicación exacta.
- **Autenticación** con Supabase Auth (login / logout).
- **Panel de administración** (`/admin`) protegido por roles:
  - Gestión de propiedades: crear, editar y listar.
  - Gestión de usuarios: directorio paginado con selector de roles.
- **Control de acceso** mediante middleware de Next.js que valida sesión y rol `admin` en Supabase antes de permitir el acceso al panel.
- **Internacionalización** (i18n) integrada en la capa de datos.

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router) |
| Estilos | Tailwind CSS 4 |
| Base de datos / Auth | Supabase |
| Mapas | Leaflet + react-leaflet |
| Lenguaje | TypeScript |

## Cómo correrlo

```bash
pnpm dev
```

La app queda disponible en [http://localhost:8000](http://localhost:8000).

Para el build de producción:

```bash
pnpm build
pnpm start
```

## Variables de entorno

Crear un archivo `.env.local` con las claves de tu proyecto en Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Estructura relevante

```
antigravity/       # Instrucciones, guías de diseño y referencias para el vibe coding
app/
  page.tsx         # Página principal con catálogo
  properties/      # Detalle de propiedad
  admin/           # Panel de administración (propiedades y usuarios)
  auth/ login/     # Flujo de autenticación
components/        # Componentes reutilizables (Navbar, PropertyCard, Pagination, etc.)
lib/               # Lógica de acceso a datos con Supabase
middleware.ts      # Protección de rutas /admin por sesión y rol
```
