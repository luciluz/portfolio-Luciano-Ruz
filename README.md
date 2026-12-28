# Portfolio de Luciano Ruz Veloso

Sitio estático de una página, hecho con [Astro](https://astro.build).

```bash
npm install
npm run dev      # http://localhost:4321/portfolio-Luciano-Ruz/
npm run build    # genera dist/
```

## Agregar un proyecto

Crea un archivo en `src/content/proyectos/`. Aparece solo en el índice y en la página, según `orden`.

```md
---
titulo: Nombre
orden: 4
resumen: Una línea para el índice.
contexto: Rol o tipo de proyecto, año
tecnologias: Python, PostgreSQL   # opcional
enlaces:
  - texto: Código en GitHub
    url: https://github.com/...
---

Texto del proyecto.
```

Para citar fuentes, usa la extensión `.mdx` y el componente `Cita` al final de un párrafo (hay ejemplos en `copiloto-interno.mdx`). Las notas se numeran solas.

## Otros cambios

- **Presentación, educación y contacto:** `src/pages/index.astro`
- **CV:** reemplaza `public/CV-Luciano-Ruz.pdf`
- **Dirección del sitio:** `site` y `base` en `astro.config.mjs`
- **Imagen para compartir:** `public/og.png` (1200 × 630)
