# APEX: website audit and SEO strategy (proposal)

22 December 2026. Section 2 describes the site before the fixes of 22 December, which are not yet committed.

**Limits of this research.** No keyword tool, Search Console or analytics data was available, so this contains **no search volumes and no measured difficulty scores**. Competition ratings are judgement calls from a handful of web searches made from a US-only search tool, not from Google Nepal. Check them in Google Keyword Planner and, once live data exists, Search Console.

## 1. The business

| | |
|---|---|
| Product | APEX: solar-powered device that detects monkeys by camera and AI, plays a sound, and is controlled by mobile app or phone call |
| Needs | Internet (SIM or Wi-Fi) for detection and online features |
| Audiences | Farmers, large farms, cooperatives, government, agricultural projects, owners of outdoor spaces, resellers |
| Goal of the site | Quote requests and reseller enquiries |
| Stack | Astro 5 + React on `@ninjainfosys/site-kit`, static, on Cloudflare; articles are Markdown in git |
| Not in the product document | Price, warranty, installation service, coverage distance, detection accuracy, battery backup, service area, country |

Content may only claim what the product document says (`DESIGN.md`). Nepal is assumed to be the main market because the site already targets it; please confirm.

## 2. Audit

### Blocking (fix before any content work)

| # | Finding | Effect |
|---|---|---|
| 1 | The live contact form cannot send. The built code always answers "This form is not connected yet". | No leads are captured. |
| 2 | No phone, email or address is filled in (`src/data/content.ts`). | No other way to reach you; weak trust signal. |
| 3 | The live site still serves `/blog/page/2`. Commit `821cab9` on `feat/landing` is not live. | Deployment does not follow this branch, or has not run. |
| 4 | No Google Search Console or Analytics tag in the built article checked. | Nothing can be measured. |

### Technical

| Finding | Fix |
|---|---|
| `robots.txt` live is only Cloudflare's content-signal comment text, with no `Sitemap:` line | Add `public/robots.txt`; check how Cloudflare's managed file combines with it |
| `http://apexsiren.com` answers 200 instead of redirecting | Turn on "Always use HTTPS" in Cloudflare |
| `www.apexsiren.com` does not respond | Add the DNS record and redirect to the bare domain |
| Organization schema points its logo at `/favicon.svg`, which is not in the build | Point it at `/brand/icon.png` |
| Home video `deterrent.mp4` is 25 MB and autoplays | Re-encode to a few MB. It is also close to Cloudflare's 25 MiB per-file asset limit |
| Page titles such as "Features · APEX" (15 characters) carry no search terms | Write descriptive titles for the product pages |
| No Product or SoftwareApplication schema | Add Product once there are facts to put in it |

### Already in place

Unique title on each page checked, meta descriptions, canonicals, Open Graph and Twitter cards, one H1 per page, sitemap, RSS, `llms.txt`, BlogPosting, BreadcrumbList and FAQPage schema, table of contents, related articles, reading time, copy-link, real 404s. `pnpm check` passes. FAQ schema should not be expected to produce rich results for a commercial site.

Not measured yet: Core Web Vitals, mobile layout, accessibility (`pnpm a11y`). These belong to the validation report.

### Content

- 14 articles of about 70 to 200 words each. They state the basics but answer less than a searcher needs.
- All dated 21 December 2026, all by the organisation, no named author.
- No external sources in any article.
- Most articles link to no other page in their text.
- Four titles and URLs start with "SOP", which readers are unlikely to search for.
- No Nepali content.

## 3. Search landscape

| Query checked | Who shows up | Gap |
|---|---|---|
| monkey deterrent Nepal | News ([Mongabay](https://news.mongabay.com/2026/07/monkey-vs-machine-nepal-tests-ai-to-fight-crop-raiding-macaques/), [Kathmandu Post](https://kathmandupost.com/national/2026/05/21/crop-raiding-monkeys-are-leaving-hill-farmers-nothing-to-live-on)), papers, blogs | No practical buying or protection guide from a supplier seen |
| how to keep monkeys away from crops | Gardening and farm sites from Kenya, South Africa, Barbados; research | Little for hill maize farming; advice is often anecdotal |
| solar AI monkey repellent price | Indian and US marketplace listings for ultrasonic gadgets | No AI camera device with a clear price seen |
| बाँदर धपाउने यन्त्र | Nepali news about gas-cannon devices handed out locally | No product or how-to page seen. Likely the best opening |

**Who else is working on this:** university prototypes (Madan Bhandari University, Tribhuvan University), student projects, and Bandar Sentinel (Baliyo Technologies), found through [Mongabay](https://news.mongabay.com/2026/07/monkey-vs-machine-nepal-tests-ai-to-fight-crop-raiding-macaques/) and search summaries. The indirect competitors are gas cannons, ultrasonic gadgets, fencing and human guards. A page-by-page competitor content analysis is still to be done.

**Where APEX can be better:** honest comparison of methods, including limits (sound loses effect as animals adapt; no single method is reliable); Nepal-specific detail; Nepali language; real field photos and results, once you have them.

## 4. Keywords

Intent: I informational, C commercial, T transactional. Competition is estimated.

| Cluster | Primary | Secondary and questions | Intent | Competition | Priority |
|---|---|---|---|---|---|
| Nepal | monkey deterrent Nepal | monkey problem in Nepal; monkey crop damage Nepal | I/C | Low to medium | 1 |
| Nepali | बाँदर धपाउने यन्त्र | बाँदर धपाउने उपाय; बाँदर धपाउने मेसिन मूल्य | I/C | Low | 1 |
| Crop protection | how to protect crops from monkeys | how to keep monkeys out of maize; monkey proof fencing | I | Medium | 1 |
| Device | solar monkey deterrent | AI monkey detector; monkey repellent device for farm | C | Low to medium | 1 |
| Price | monkey repellent machine price in Nepal | solar monkey repellent price | T | Low | 2, needs a price or pricing factors |
| Comparison | do ultrasonic monkey repellents work | do sounds scare monkeys away; monkey gun vs electronic deterrent | C | Low to medium | 2 |
| Losses and relief | monkey crop damage compensation Nepal | how to claim; crop insurance wildlife | I | Low to medium | 2 |
| Home | how to keep monkeys away from house | ...from garden, from roof | I | High | 3, weak buying intent |

## 5. Structure

Three pillars. Each supporting article links up to its pillar, to one or two siblings, and to one product page.

| Pillar | URL | Supporting | Product page |
|---|---|---|---|
| Protecting crops from monkeys | `/blog/protect-crops-from-monkeys` (expand) | crops raided, fencing, sounds, home and garden, comparisons | `/how-it-works` |
| Monkeys and farming in Nepal | `/blog/monkey-deterrent-nepal` (expand) | Nepali guide, compensation, maize season | `/applications` |
| Choosing and using a solar AI deterrent | `/blog/solar-monkey-deterrent-for-farms` (expand) | detection, phone siren, install, care, troubleshooting | `/features`, `/contact` |

Anchor text describes the target ("how sound deterrents lose effect"), never "click here". Product pages link back to their pillar.

## 6. Three-month calendar

One piece a week, Tuesdays. "Expand" rewrites an existing URL, so the article count stays manageable and quality can stay high. Secondary keywords and audiences follow the clusters above.

| Date 2027 | Working title | Primary keyword | Intent | Reader | Category | Priority | Links to |
|---|---|---|---|---|---|---|---|
| 5 Jan | How to protect crops from monkeys (expand) | how to protect crops from monkeys | I | Farmers | Crop protection | 1 | How it works |
| 12 Jan | Monkey deterrents in Nepal: what hill farmers can use (expand) | monkey deterrent Nepal | I/C | Farmers, cooperatives | Nepal | 1 | Applications |
| 19 Jan | बाँदरबाट बाली कसरी जोगाउने | बाँदर धपाउने उपाय | I | Farmers | नेपाली | 1 | Contact |
| 26 Jan | Choosing a solar monkey deterrent (expand) | solar monkey deterrent | C | Farms | Buying guide | 1 | Features |
| 2 Feb | Do sounds and ultrasonic devices scare monkeys? (expand) | do ultrasonic monkey repellents work | C | All | Crop protection | 2 | Features |
| 9 Feb | Gas cannon, fence, guard or AI camera: a comparison | monkey repellent machine | C | Farmers, cooperatives | Buying guide | 1 | How it works |
| 16 Feb | Guarding maize from monkeys, stage by stage | keep monkeys out of maize | I | Farmers | Crop protection | 2 | How it works |
| 23 Feb | Monkey crop damage compensation in Nepal | monkey crop damage compensation Nepal | I | Farmers, government | Nepal | 2 | Applications |
| 2 Mar | What a monkey deterrent costs, and what changes the price | monkey repellent machine price in Nepal | T | Buyers | Buying guide | 2, explain price factors only: the kit check does not allow prices on the site | Contact |
| 9 Mar | बाँदर धपाउने यन्त्र: किन्नुअघि के हेर्ने | बाँदर धपाउने यन्त्र | C | Farmers | नेपाली | 1 | Contact |
| 16 Mar | Installing APEX (expand) | how to install monkey deterrent | I | Customers | How to | 3 | Features |
| 23 Mar | Community monkey control for cooperatives | community monkey control | C | Cooperatives, government | Nepal | 2 | Applications |
| 30 Mar | How AI detects monkeys (merge the two detection articles) | AI monkey detection | I | Projects, resellers | Product | 3 | How it works |

Each article gets: slug, meta title and description, H1 to H3 outline, sourced facts, FAQs, internal links, one call to action, and your review before publishing. Compensation rules and research figures must be checked against original sources first.

## 7. Blog system

Keep the existing kit and Markdown. Do not build a new blog.

| Requested | Today | Proposal |
|---|---|---|
| Featured, latest, categories | Yes | Keep |
| Pagination | Removed today at your request | Add back when the list is long, about 30 articles |
| Search | No | Small client-side filter |
| Author and update date | Fields exist or kit supports them | Named author with Person schema, real `updated` dates |
| Social sharing | Copy link only | Add Facebook, X, LinkedIn, email. The kit check does not allow WhatsApp or Viber |
| Editing without code | No | Git-based editor (Decap or Sveltia CMS) on your GitLab; needs a GitLab OAuth app |
| Nepali | No | Nepali articles with `lang="ne"`; full `/ne/` site later if they earn traffic |

Changes the kit does not support should go into site-kit or stay as small local additions.

## 8. Order of work

1. **Unblock:** contact form, contact details, deployment, Search Console, Analytics.
2. **Technical fixes:** section 2, plus renaming the SOP URLs with redirects.
3. **Blog features:** section 7.
4. **First batch:** the four January articles.
5. **Validate and report:** links, metadata, schema, sitemap, mobile, speed, accessibility.

## 9. Measuring

Record a baseline in the first month. Then track monthly: pages indexed, impressions, clicks, average position per cluster, and quote requests from organic visitors. Review the calendar against this at the end of March. Rankings cannot be guaranteed, and a new domain may take months to show movement.

## 10. Needed from you

1. Where should the contact form send enquiries, and what phone, email and address may be shown?
2. Is Nepal the main market, and should we publish in Nepali? Who will check the Nepali text?
3. Can you share price or pricing factors, warranty, installation and service area?
4. Are there real field installations, photos or results, and a named person to sign articles?
5. Who has access to Cloudflare, and which branch does the live site deploy from?
