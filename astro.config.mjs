import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import siteKit from '@ninjainfosys/site-kit/integration';

// The Insights front is our own (src/pages/blog/index.astro); the rest stay the kit's.
const blogRoutes = {
  name: 'blog-routes',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      for (const route of ['[slug]', 'page/[page]', 'tag/[tag]']) {
        injectRoute({ pattern: `/blog/${route}`, entrypoint: `@ninjainfosys/site-kit/pages/blog/${route}.astro` });
      }
    },
  },
};

export default defineConfig({
  // Placeholder until the domain is known. Keep in step with src/config/site.ts.
  site: 'https://example.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', assets: 'assets' },
  devToolbar: { enabled: false },
  // Fetch a page when its link is hovered, so it opens without a wait.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // The glossary is off for now.
  integrations: [siteKit({ pages: { glossary: false, blog: false } }), react(), blogRoutes],
});
