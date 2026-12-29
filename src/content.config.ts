import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    plate: z.string(),
    title: z.string(),
    subtitle: z.string(),
    category: z.enum(['Graphics & Systems', 'Interactive Systems', 'Backend & Tools']),
    year: z.string(),
    role: z.string(),
    status: z.string().default('Completed'),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    stack: z.array(z.string()),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    highlights: z.array(z.string()),
  }),
});

export const collections = { projects };
