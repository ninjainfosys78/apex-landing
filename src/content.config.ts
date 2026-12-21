import { defineCollection } from 'astro:content';
import { blogLoader } from '@ninjainfosys/site-kit/lib/blog-loader';
import { postSchema } from '@ninjainfosys/site-kit/lib/blog-schema';

const blog = defineCollection({
  loader: blogLoader({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => postSchema.extend({ cover: image().optional() }),
});

export const collections = { blog };
