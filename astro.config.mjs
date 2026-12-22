import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import siteKit from '@ninjainfosys/site-kit/integration';

// The Insights front is our own (src/pages/blog/index.astro); the rest stay the kit's.
const blogRoutes = {
  name: 'blog-routes',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      for (const route of ['[slug]', 'tag/[tag]']) {
        injectRoute({ pattern: `/blog/${route}`, entrypoint: `@ninjainfosys/site-kit/pages/blog/${route}.astro` });
      }
    },
  },
};

// The Worker answers /api/contact on the live site; this does it for `pnpm dev`.
const contactApi = {
  name: 'contact-api',
  hooks: {
    'astro:server:setup': ({ server }) => {
      try { process.loadEnvFile('.env'); } catch { /* no .env: the form reports it cannot send */ }
      server.middlewares.use('/api/contact', async (req, res) => {
        const { handleContact } = await server.ssrLoadModule('/src/server/contact.ts');
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const body = req.method === 'POST' ? Buffer.concat(chunks) : undefined;
        const reply = await handleContact(new Request('http://localhost/api/contact', { method: req.method, body }), process.env);
        res.writeHead(reply.status, { 'Content-Type': 'application/json' });
        res.end(await reply.text());
      });
    },
  },
};

export default defineConfig({
  // Keep in step with src/config/site.ts.
  site: 'https://apexsiren.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', assets: 'assets' },
  devToolbar: { enabled: false },
  // Fetch a page when its link is hovered, so it opens without a wait.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // The glossary is off for now.
  integrations: [siteKit({ pages: { glossary: false, blog: false } }), react(), blogRoutes, contactApi],
});
