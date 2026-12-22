import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const posts = defineCollection({
  loader: glob({pattern:'**/*.md',base:'./src/content/posts',generateId:({entry})=>entry.replace(/\.md$/, '')}),
  schema: z.object({title:z.string(),date:z.coerce.date(),categories:z.array(z.string()),tags:z.array(z.string()),slug:z.string(),sourceUrl:z.string().url().optional(),lang:z.enum(['ko','en','ja']).default('ko')})
});
export const collections = {posts};
