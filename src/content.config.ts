import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().or(z.any()).optional().transform((v) => (typeof v === 'string' ? v : '')),
    categories: z.any().optional().default([]).transform((v) => (Array.isArray(v) ? v.map(String) : typeof v === 'string' ? [v] : [])),
    tags: z.any().optional().default([]).transform((v) => (Array.isArray(v) ? v.map(String) : typeof v === 'string' ? [v] : [])),
    top: z.union([z.boolean(), z.string(), z.any()]).optional().default(false).transform((v) => v === true),
    comments: z.boolean().optional().default(true),
    copyright: z.boolean().optional().default(true),
    password: z.string().or(z.any()).optional().transform((v) => (typeof v === 'string' ? v : undefined)),
    abstract: z.string().or(z.any()).optional().transform((v) => (typeof v === 'string' ? v : undefined)),
    message: z.string().or(z.any()).optional().transform((v) => (typeof v === 'string' ? v : undefined)),
    katex: z.union([z.boolean(), z.string(), z.object({})]).optional().default(false).transform((v) => v === true),
    permalink: z.any().optional().transform((v) => (typeof v === 'string' ? v : undefined)),
  }),
});

export const collections = { blog };
