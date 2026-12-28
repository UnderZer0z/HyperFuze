import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const optionalDate = z.preprocess(
  (val) => (val === '' || val === null ? undefined : val),
  z.coerce.date().optional()
);

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: optionalDate,
    heroImage: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const games = defineCollection({
  loader: glob({ base: './src/content/games', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    coverImage: z.string().optional(),
    genres: z.array(z.string()).default([]),
    developer: z.string().optional(),
    website: z.string().optional(),
    status: z.enum(['released', 'upcoming']).default('released'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const developers = defineCollection({
  loader: glob({ base: './src/content/developers', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    name: z.string(),
    bio: z.string(),
    logo: z.string().optional(),
    website: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, games, developers };
