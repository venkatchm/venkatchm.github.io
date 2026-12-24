import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    teaser: z.string(),
    kind: z.string().default('Post'),
    // Leave date out while a post is a draft; the site shows [date].
    date: z.coerce.date().optional(),
    // Drafts show up with a "Draft" label. Set to false when a post is ready.
    draft: z.boolean().default(true),
    order: z.number().default(100),
  }),
});

export const collections = { writing };
