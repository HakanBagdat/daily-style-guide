import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['daily', 'travel', 'savings']),
    lang: z.enum(['tr', 'en', 'de']),
    coverImage: z.string(),
    pinterestKeyword: z.string().optional(),
    picks: z
      .array(
        z.object({
          name: z.string(),
          note: z.string(),
          url: z.string().url(),
          type: z.enum(['amazon_search', 'brand_direct']),
          code: z.string().optional(),
        })
      )
      .optional(),
  }),
});

export const collections = { blog };
