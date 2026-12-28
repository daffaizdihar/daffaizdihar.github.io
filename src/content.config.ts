import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const metricStatusEnum = z.enum([
  'actual',
  'projected',
  'estimated',
  'case-provided',
  'simulated',
]);

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    role: z.string(),
    organization: z.string(),
    period: z.string(),
    category: z.enum(['business-finance', 'product-pm', 'data-ai', 'engineering']),
    contextType: z.enum(['internship', 'competition', 'case-exercise', 'academic']),
    contributionScope: z.enum(['individual', 'collaborative', 'pm-led']),
    evidenceStatus: z.enum(['actual', 'projected', 'simulated', 'case-provided', 'mixed']),
    section: z.enum(['project', 'experience-highlight']).default('project'),
    featured: z.boolean().default(false),
    order: z.number().int(),
    summary: z.string(),
    keyMetrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
          status: metricStatusEnum,
          note: z.string().optional(),
        })
      )
      .default([]),
    restrictedVisualsNote: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { work };
