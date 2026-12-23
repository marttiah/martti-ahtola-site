import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    pubDate: z.coerce.date(),
    pillar: z.enum(['pharma', 'lab', 'notes']),
    type: z.string().default('Article'),
    journal: z.string().optional(),
    articleUrl: z.string().url().optional(),
    articleLabel: z.string().optional(),
    pdfUrl: z.string().url().optional(),
    linkedinUrl: z.string().url().optional(),
    youtubeUrl: z.string().url().optional(),
    spotifyUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    draftNote: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    pillar: z.enum(['pharma', 'lab']),
    status: z.enum(['Published', 'In Progress', 'Completed']),
    updatedDate: z.coerce.date(),
    featured: z.boolean().default(false),
    repoUrl: z.string().url().optional(),
    externalUrl: z.string().url().optional(),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { writing, projects };
