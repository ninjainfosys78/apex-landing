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
The contact form posts to `/api/contact` (`worker/index.ts`), which saves it in DCM under Apex, Contact.
For `pnpm dev`, copy `.env.example` to `.env`; the live values are `vars` in `wrangler.jsonc`.
The home and About pages play `public/video/deterrent.mp4`, with `deterrent.jpg` as its still.

Insights articles are Markdown files in `src/content/blog`. `draft: true` keeps one off the live site.
Set `PUBLIC_GSC_VERIFICATION` and `PUBLIC_GA_ID` at build time for Search Console and Analytics. The glossary is turned off in `astro.config.mjs`.
