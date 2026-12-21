# APEX website

Astro + React on `@ninjainfosys/site-kit`.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # redirects, dist/ and sitemap.xml
pnpm check    # site-kit credits and launch checks
pnpm a11y     # first run: pnpm exec astro preview --port 4363
```

Product facts are in `src/data/content.ts`, header and footer in `src/config/kit.ts`.
The contact form posts to `PUBLIC_CONTACT_ENDPOINT` and says so when it is not set.
The home and About pages play `public/video/deterrent.mp4`, with `deterrent.jpg` as its still.

Insights articles are Markdown files in `src/content/blog`. The glossary is turned off in `astro.config.mjs`.
