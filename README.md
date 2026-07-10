# Inversiones Playmar — Web

Next.js + TypeScript + Tailwind

**Modo local por defecto:** propiedades y leads en `data/local/*.json`, fotos en `public/uploads/`. Sin Supabase.

---

## Setup en local

### 1. Instalar dependencias

```bash
npm install
```

### 2. Variables de entorno

```bash
cp .env.example .env
```

Mínimo para desarrollo:

- `ADMIN_PASSWORD` y `ADMIN_PIN` (acceso a `/admin`)
- `ADMIN_SESSION_SECRET` (genera uno con `openssl rand -base64 32`)

Supabase es **opcional**. Si añades `NEXT_PUBLIC_SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`, la app usará la base de datos en la nube en lugar del almacenamiento local.

### 3. Desarrollo

```bash
npm run dev
```

- Web: [http://localhost:3000](http://localhost:3000)
- Admin propiedades: `/admin`
- Admin leads: `/admin/leads`

La primera vez que arranques, se crea `data/local/properties.json` con el catálogo de ejemplo.

---

## Despliegue en Vercel

1. Conecta el repo en [Vercel](https://vercel.com).
2. **Environment Variables**: `ADMIN_PASSWORD`, `ADMIN_PIN`, `ADMIN_SESSION_SECRET`, y las de email si quieres avisos.
3. Sin Supabase, Vercel sirve el catálogo de demo (solo lectura). Para editar propiedades en producción, configura Supabase o trabaja en local.

---

## Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Almacenamiento local (JSON + ficheros) o Supabase (opcional)
