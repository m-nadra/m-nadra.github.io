import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/blog", pattern: ["pl/*.md", "en/*.md"] }),
  schema: z.object({
    title: z.string().trim().min(1),
    summary: z.string().trim().min(1),
    createdAt: z.iso.date(),
    categories: z.array(z.string().trim().min(1)).min(1),
  }),
});

export const collections = { blog };
