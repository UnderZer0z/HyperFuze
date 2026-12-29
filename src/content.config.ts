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
    status: z.enum(['in-development', 'upcoming', 'released']).default('released'),
    releaseDate: optionalDate,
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

const communities = defineCollection({
  loader: glob({ base: './src/content/communities', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    platform: z.enum(['discord', 'facebook', 'whatsapp', 'reddit', 'other']).default('discord'),
    members: z.string().optional(),
    category: z.string().default('גיימינג'),
    inviteUrl: z.string().optional(),
    accentColor: z.string().default('#5865F2'),
    featured: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

const events = defineCollection({
  loader: glob({ base: './src/content/events', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    location: z.string().default('אונליין'),
    type: z.enum(['online', 'in-person', 'game-jam']).default('online'),
    url: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const creators = defineCollection({
  loader: glob({ base: './src/content/creators', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    name: z.string(),
    handle: z.string().optional(),
    bio: z.string(),
    platform: z.enum(['youtube', 'twitch', 'tiktok', 'instagram']).default('youtube'),
    avatar: z.string().optional(),
    url: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

const jobs = defineCollection({
  loader: glob({ base: './src/content/jobs', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    studio: z.string(),
    role: z.string().default('פיתוח'),
    type: z.string().default('שיתוף פעולה'),
    description: z.string(),
    contactUrl: z.string().optional(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  posts,
  games,
  developers,
  communities,
  events,
  creators,
  jobs,
};
