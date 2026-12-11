import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Posts live in `src/content/blog/**` and keep the historical frontmatter that
 * was written for the previous Hexo/self-built theme. `date` is the original
 * field name; the MultiTerm components read `published`, so the schema exposes
 * both and the transform aliases one to the other.
 */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string(),
      date: z.coerce.date(),
      description: z
        .string()
        .or(z.any())
        .optional()
        .transform((v) => (typeof v === 'string' ? v : '')),
      categories: z
        .any()
        .optional()
        .default([])
        .transform((v) =>
          Array.isArray(v) ? v.map(String) : typeof v === 'string' ? [v] : [],
        ),
      tags: z
        .any()
        .optional()
        .default([])
        .transform((v) =>
          Array.isArray(v) ? v.map(String) : typeof v === 'string' ? [v] : [],
        ),
      top: z
        .union([z.boolean(), z.string(), z.any()])
        .optional()
        .default(false)
        .transform((v) => v === true),
      comments: z.boolean().optional().default(true),
      copyright: z.boolean().optional().default(true),
      password: z
        .string()
        .or(z.any())
        .optional()
        .transform((v) => (typeof v === 'string' ? v : undefined)),
      abstract: z
        .string()
        .or(z.any())
        .optional()
        .transform((v) => (typeof v === 'string' ? v : undefined)),
      message: z
        .string()
        .or(z.any())
        .optional()
        .transform((v) => (typeof v === 'string' ? v : undefined)),
      katex: z
        .union([z.boolean(), z.string(), z.object({})])
        .optional()
        .default(false)
        .transform((v) => v === true),
      permalink: z
        .any()
        .optional()
        .transform((v) => (typeof v === 'string' ? v : undefined)),
      // MultiTerm fields
      author: z.string().optional(),
      series: z.string().optional(),
      toc: z.boolean().optional().default(true),
      draft: z.boolean().optional().default(false),
    })
    .transform((data) => ({ ...data, published: data.date })),
});

const home = defineCollection({
  loader: glob({ pattern: ['home.md', 'home.mdx'], base: './src/content' }),
  schema: ({ image }) =>
    z.object({
      avatarImage: z
        .strictObject({
          src: image(),
          alt: z.string().optional().default('My avatar'),
        })
        .optional(),
      githubCalendar: z.string().optional(),
    }),
});

const addendum = defineCollection({
  loader: glob({ pattern: ['addendum.md', 'addendum.mdx'], base: './src/content' }),
  schema: ({ image }) =>
    z.object({
      avatarImage: z
        .strictObject({
          src: image(),
          alt: z.string().optional().default('My avatar'),
        })
        .optional(),
    }),
});

export const collections = { posts, home, addendum };
