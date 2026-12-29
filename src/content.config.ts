import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const common = { locale: z.enum(['en', 'es']).default('en'), draft: z.boolean().default(false) };
const links = z.object({ label: z.enum(['Google Scholar', 'ORCID', 'GitHub', 'LinkedIn', 'Website']), url: z.url() });
const people = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/people' }), schema: z.object({
  ...common, name: z.string(), role: z.enum(['Principal Investigator', 'Researchers', 'PhD Students', 'MSc Students', 'BSc Members', 'Undergraduate Students', 'Alumni']),
  position: z.string(), programUrl: z.url().optional(), interests: z.array(z.string()), education: z.array(z.string()).default([]), email: z.email().optional(), photo: z.string().startsWith('/images/').optional(), links: z.array(links).default([]), order: z.number().default(0),
}) });
const publications = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/publications' }), schema: z.object({
  ...common, type: z.enum(['journal', 'conference', 'preprint', 'presentation', 'thesis']), title: z.string(), authors: z.array(z.string()).min(1), venue: z.string(), year: z.number().int().min(1900), month: z.number().int().min(1).max(12).optional(),
  volume: z.string().optional(), issue: z.string().optional(), pages: z.string().optional(), url: z.url().optional(), doi: z.string().regex(/^10\.\d{4,9}\/\S+$/).optional(), pdf: z.url().optional(), code: z.url().optional(),
}) });
const projects = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/projects' }), schema: z.object({
  ...common, title: z.string(), summary: z.string(), status: z.enum(['active', 'completed']), startYear: z.number().int().optional(), endYear: z.number().int().optional(), featured: z.boolean().default(false), funding: z.array(z.string()).default([]), collaborators: z.array(z.string()).default([]), url: z.url().optional(),
}) });
const news = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/news' }), schema: z.object({
  ...common, title: z.string(), summary: z.string(), date: z.coerce.date(), datePrecision: z.enum(['day', 'month']).default('day'), category: z.enum(['Lab news', 'Conference', 'Publication', 'People', 'Academic activity']), image: z.string().startsWith('/images/news/').optional(), imageAlt: z.string().optional(),
}) });
export const collections = { people, publications, projects, news };
