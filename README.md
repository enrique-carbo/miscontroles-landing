# MisControles — Landing

Landing page y documentación interactiva de MisControles: historia clínica personal y gestor de medicación crónica local-first, cifrado en reposo y exportable para tu médico.

## Requisitos

- Node.js
- pnpm

## Desarrollo

1. Instalar dependencias:

   ```bash
   pnpm install
   ```

2. Levantar el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

3. Compilar para producción:

   ```bash
   pnpm build
   ```

## Producción

- Dominio canónico: `https://www.miscontroles.com.ar`
- Redirigir `https://miscontroles.com.ar` → `https://www.miscontroles.com.ar` con un 301/308 permanente desde el hosting/DNS.
- Si cambia el dominio, actualizar `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD en `index.html`, `public/robots.txt` y `public/sitemap.xml`.
