import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ pt: z.string().min(1), en: z.string().min(1) });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number().int().positive(),
      title: localized,
      summary: z.object({ pt: z.string().min(1).max(160), en: z.string().min(1).max(160) }),
      context: localized,
      year: z.string().min(4),
      tags: z.array(z.string()).min(1).max(5),
      repo: z.url().startsWith('https://github.com/Rodrigogc150/'),
      cover: image(),
    }),
});

export const collections = { projects };
