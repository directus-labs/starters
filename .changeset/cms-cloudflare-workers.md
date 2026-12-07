---
"directus-cms-starter": minor
"directus-cms-i18n-starter": minor
---

The CMS and CMS i18n frontends can now deploy to Cloudflare Workers as well as Vercel and Netlify, including a Deploy to Cloudflare button for each one.

- Each frontend ships a `wrangler.jsonc`, a `.dev.vars.example`, and scripts to preview and deploy on Cloudflare. Next.js uses the OpenNext adapter; Nuxt, SvelteKit and Astro switch to their Cloudflare build when `WORKERS_CI` is set, which Cloudflare's builds do automatically. Other builds still target Vercel.
- The Next.js and Astro Directus clients skip their shared request queue on Workers, which cancel a request that waits on another request's timer.
- SvelteKit loads Directus redirects on the first request instead of at startup, since Workers block network calls outside a request.
