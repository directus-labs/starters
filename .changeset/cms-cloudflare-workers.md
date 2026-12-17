---
"directus-cms-starter": minor
"directus-cms-i18n-starter": minor
---

Added Cloudflare Workers deployment to all six CMS frontends, alongside Vercel and Netlify, with a Deploy to Cloudflare button for each one.

- Each frontend gained a `wrangler.jsonc` and a `.dev.vars.example`; Next.js also gained a `deploy` script for the OpenNext build. Next.js used the OpenNext adapter; Nuxt, SvelteKit and Astro switched to their Cloudflare build when `WORKERS_CI` is set, which Cloudflare's builds do automatically. Elsewhere, Nuxt kept its existing host detection and SvelteKit and Astro still built for Vercel.
- The Next.js, Astro and SvelteKit Directus clients skipped their shared request queue on Workers, which cancel a request that waits on another request's timer.
- SvelteKit loaded Directus redirects on request instead of at startup, since Workers block network calls outside a request, and retried the load if it failed.
