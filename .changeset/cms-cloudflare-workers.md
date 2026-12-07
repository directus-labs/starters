---
"directus-cms-starter": minor
---

The CMS frontends (Next.js, Nuxt, SvelteKit, Astro) can now deploy to Cloudflare Workers as well as Vercel.

- Each frontend ships a `wrangler.jsonc` and `preview:cloudflare` / `deploy:cloudflare` scripts. Next.js uses the OpenNext adapter; Nuxt, SvelteKit and Astro switch to their Cloudflare build when `WORKERS_CI` is set, which Workers Builds does automatically. Other builds still target Vercel.
- The Next.js and Astro Directus clients skip their shared request queue on Workers, which cancel a request that waits on another request's timer.
- SvelteKit loads Directus redirects on the first request instead of at startup, since Workers block network calls outside a request.
