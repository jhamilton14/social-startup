import { defineCollection, z } from 'astro:content';

const companiesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    founded: z.number(),
    founders: z.array(z.string()),
    industry: z.string(),
    revenue: z.string(),
    valuation: z.string(),
  }),
});

export const collections = {
  'companies': companiesCollection,
};