# Portfolio de Josema Cruz

Portfolio y blog, en español (`/`) e inglés (`/en/`). Hecho con Astro; se publica como web estática.

```sh
npm install
npm run dev      # http://localhost:4321, incluye los borradores
npm run build    # genera dist/
npm run check    # tipos
```

## Escribir una entrada del blog

```sh
npm run lab "Título de la entrada"
```

Crea un borrador numerado en `src/content/labs/es/`. Quita `draft: true` para publicarlo.
Para la versión en inglés, copia el archivo a `src/content/labs/en/` con el mismo nombre.

## Dónde está cada cosa

- `src/data/site.ts`: todos los textos de la portada y los enlaces.
- `src/components/Home.astro`: la portada.
- `src/assets/monet.jpg`: Claude Monet, «Puente sobre un estanque de nenúfares» (1899). Imagen CC0 del Met, vía Wikimedia Commons.
- `src/content/labs/`: entradas del blog en Markdown (se publican en `/blog/`).
- `src/styles/global.css`: diseño.

En Vercel la URL pública se detecta sola. En otro hosting, compila con `SITE_URL=https://tu-dominio`.
