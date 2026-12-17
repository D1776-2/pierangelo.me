import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    locale: z.enum(['it', 'en']),
    slug: z.string(),
    translationSlug: z.string(),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    pillars: z.array(z.enum(['martech', 'growth', 'automation'])).min(1),
    role: z.string(),
    context: z.string(),
    period: z.string(),
    status: z.string(),
    confidentialityLevel: z.enum(['public', 'sanitized', 'architecture-only']).default('sanitized'),
    coverImage: z.string(),
    coverAlt: z.string(),
    mediaTypes: z.array(z.string()).default([]),
    metrics: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
          note: z.string().optional(),
        }),
      )
      .min(1),
    stack: z.array(z.string()).min(1),
  }),
});

export const collections = { projects };
