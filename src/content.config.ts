import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lecciones = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lecciones' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    orden: z.number(),
    nivel: z.enum(['básico', 'intermedio', 'avanzado']).default('básico'),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { lecciones };
