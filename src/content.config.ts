import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    orden: z.number(),
    // Una línea: aparece en el índice de la presentación.
    resumen: z.string(),
    contexto: z.string(),
    tecnologias: z.string().optional(),
    enlaces: z.array(z.object({ texto: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { proyectos };
