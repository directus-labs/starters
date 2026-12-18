# Directus Starter Templates

This repo provides a collection of starter templates for building web applications with Directus integration.

Each template is designed to be:

- **Reusable**: Modular codebases that can be easily extended.
- **Framework-Specific**: Tailored implementations for popular frameworks like Next.js, Nuxt, SvelteKit, and Astro.
- **Scalable**: Suitable for small to medium projects and scalable to larger applications.

---

## **Directus Version & Licensing**

These starters run on **Directus 12**. Directus 12 introduces [licensing tiers](https://directus.io/docs/licensing/overview): the free **core** tier has limits on users, collections, flows, and features like custom permission rules. A `LICENSE_KEY` raises those limits and unlocks licensed capabilities — which starter you pick determines whether core is enough (see table below).

| Starter      | Default tier | Without a license                                                                  | With a `LICENSE_KEY`                                                        |
| ------------ | ------------ | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **cms**      | Core (free)  | `template/` — full RBAC skeleton, flat permission rules (3 seed users)            | Apply `template-licensed/` for enforceable filters, validation, field lists   |
| **cms-i18n** | Team         | Requires a `LICENSE_KEY` (schema exceeds core tier limits)                         | Licensed RBAC + i18n permission deltas                                      |
| **blank**    | Core (free)  | Works out of the box                                                                | Same unlocks as cms                                                          |
| **simple-crm**       | Core (free) | Works out of the box (no public permissions)                              | Higher limits only                                                          |
| **simple-ecommerce** | Core (free) | `template/` with flat Public read rules                                   | Apply `template-licensed/` to hide inactive products and private files      |
| **help-center**      | Core (free) | `template/` with flat Public and Team rules                               | Apply `template-licensed/` for published-only articles and Team self-access |

RBAC and licensed setup: [`cms/directus/README.md`](cms/directus/README.md).

Directus 12 uses `version=published` for live content (formerly `main`); every versioned item also has a `draft` version. Frontends here handle both keys.

---

## **Available Templates**

### CMS

A full-featured CMS starter with pages, blog posts, dynamic forms, live preview, and visual editing.

| Framework     | Source                                                                             | Deploy                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Next.js**   | [cms/nextjs](https://github.com/directus-labs/starters/tree/main/cms/nextjs)       | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/directus-labs/starters/tree/main/cms/nextjs&env=NEXT_PUBLIC_DIRECTUS_URL,NEXT_PUBLIC_SITE_URL,DIRECTUS_SERVER_TOKEN,NEXT_PUBLIC_ENABLE_VISUAL_EDITING) [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/directus-labs/starters&branch=main&create_from_path=cms/nextjs) [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/directus-labs/starters/tree/main/cms/nextjs) |
| **Nuxt**      | [cms/nuxt](https://github.com/directus-labs/starters/tree/main/cms/nuxt)           | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/directus-labs/starters/tree/main/cms/nuxt&env=DIRECTUS_URL,NUXT_PUBLIC_SITE_URL,DIRECTUS_SERVER_TOKEN,NUXT_PUBLIC_ENABLE_VISUAL_EDITING) [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/directus-labs/starters&branch=main&create_from_path=cms/nuxt) [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/directus-labs/starters/tree/main/cms/nuxt) |
| **Astro**     | [cms/astro](https://github.com/directus-labs/starters/tree/main/cms/astro)         | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/directus-labs/starters/tree/main/cms/astro&env=PUBLIC_DIRECTUS_URL,PUBLIC_SITE_URL,DIRECTUS_SERVER_TOKEN,PUBLIC_ENABLE_VISUAL_EDITING) [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/directus-labs/starters/tree/main/cms/astro) |
| **SvelteKit** | [cms/sveltekit](https://github.com/directus-labs/starters/tree/main/cms/sveltekit) | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/directus-labs/starters/tree/main/cms/sveltekit&env=PUBLIC_DIRECTUS_URL,PUBLIC_SITE_URL,DIRECTUS_SERVER_TOKEN,PUBLIC_ENABLE_VISUAL_EDITING) [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/directus-labs/starters/tree/main/cms/sveltekit) |

> **Adapter note:** Astro and SvelteKit build for Cloudflare Workers when Cloudflare builds them (it sets `WORKERS_CI`) and for Vercel everywhere else. To deploy to Netlify or another provider, swap the adapter in the config before deploying — see each template's README for instructions.

→ [View CMS templates](./cms/)

### CMS with i18n

The same CMS starter with built-in internationalization: locale-based routing, Directus translation integration, and a
language switcher.

| Framework   | Source                                                                                 | Deploy                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Next.js** | [cms-i18n/nextjs](https://github.com/directus-labs/starters/tree/main/cms-i18n/nextjs) | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/directus-labs/starters/tree/main/cms-i18n/nextjs&env=NEXT_PUBLIC_DIRECTUS_URL,NEXT_PUBLIC_SITE_URL,DIRECTUS_SERVER_TOKEN,NEXT_PUBLIC_ENABLE_VISUAL_EDITING) [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/directus-labs/starters&branch=main&create_from_path=cms-i18n/nextjs) [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/directus-labs/starters/tree/main/cms-i18n/nextjs) |
| **Nuxt**    | [cms-i18n/nuxt](https://github.com/directus-labs/starters/tree/main/cms-i18n/nuxt)     | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/directus-labs/starters/tree/main/cms-i18n/nuxt&env=DIRECTUS_URL,NUXT_PUBLIC_SITE_URL,DIRECTUS_SERVER_TOKEN,NUXT_PUBLIC_ENABLE_VISUAL_EDITING) [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/directus-labs/starters&branch=main&create_from_path=cms-i18n/nuxt) [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/directus-labs/starters/tree/main/cms-i18n/nuxt) |

→ [View CMS i18n templates](./cms-i18n/)

### Backend-only templates

Directus data models with sample content and no frontend. Apply them with `npx directus-template-cli@latest init` or from each template's `directus/` folder.

| Template | What it is |
| --- | --- |
| [Simple CRM](./simple-crm/) | Contacts, organizations, deals pipeline, and activities |
| [Simple eCommerce](./simple-ecommerce/) | Products with variants, categories, customers, orders, and tax rates |
| [Help Center](./help-center/) | Multilingual help articles, collections, and article feedback |

---

## **Required Environment Variables**

Each framework requires your Directus URL, a server-side token, and a site URL. The token (`DIRECTUS_SERVER_TOKEN`)
comes from your **admin account** (the one you create during Directus first-launch onboarding) and is used server-side for content access, preview, and form submissions. See the
individual template README for full setup details.

### CMS — Next.js

```
NEXT_PUBLIC_DIRECTUS_URL=https://your-project.directus.app
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DIRECTUS_SERVER_TOKEN=your-webmaster-token
NEXT_PUBLIC_ENABLE_VISUAL_EDITING=true
```

### CMS — Nuxt

```
DIRECTUS_URL=https://your-project.directus.app
NUXT_PUBLIC_SITE_URL=http://localhost:3000
DIRECTUS_SERVER_TOKEN=your-webmaster-token
NUXT_PUBLIC_ENABLE_VISUAL_EDITING=true
```

### CMS — Astro

```
PUBLIC_DIRECTUS_URL=https://your-project.directus.app
PUBLIC_SITE_URL=http://localhost:3000
DIRECTUS_SERVER_TOKEN=your-webmaster-token
PUBLIC_ENABLE_VISUAL_EDITING=true
```

### CMS — SvelteKit

```
PUBLIC_DIRECTUS_URL=https://your-project.directus.app
PUBLIC_SITE_URL=http://localhost:3000
DIRECTUS_SERVER_TOKEN=your-webmaster-token
PUBLIC_ENABLE_VISUAL_EDITING=true
```

### CMS i18n — Next.js

```
NEXT_PUBLIC_DIRECTUS_URL=https://your-project.directus.app
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DIRECTUS_SERVER_TOKEN=your-webmaster-token
NEXT_PUBLIC_ENABLE_VISUAL_EDITING=true
```

### CMS i18n — Nuxt

```
DIRECTUS_URL=https://your-project.directus.app
NUXT_PUBLIC_SITE_URL=http://localhost:3000
DIRECTUS_SERVER_TOKEN=your-webmaster-token
NUXT_PUBLIC_ENABLE_VISUAL_EDITING=true
```

> **Note:** A `DIRECTUS_ADMIN_TOKEN` is also needed locally for type generation (`pnpm run generate:types`). This is the
> token from your Admin account and should never be used at runtime or committed to version control.

---

## **Getting Started**

### **Using Directus with a Cloud Instance (Recommended)**

1. **Create a New Project**:

   - Visit [Directus Cloud](https://directus.io/cloud/) and create a new project.
   - During setup, select the **CMS** template.
   - Once started, it will take around 90 seconds for the Cloud Project to be created.
   - You will receive an email with your project URL, email, and password for logging in.

2. **Access Your New Project**:

   - Log in to your project using the URL provided in your email or from the Directus Cloud Dashboard.

3. **Generate a server token**:

   - Go to the **Users Directory** and open your admin account.
   - For local Docker, this is the admin account you created during first-launch onboarding.
   - Scroll down to the **Token** field, generate a static token, and save it — this is your `DIRECTUS_SERVER_TOKEN`.
   - For local type generation, you can also generate a token on the **Admin** user — this is your
     `DIRECTUS_ADMIN_TOKEN` (never exposed at runtime).
   - **Do not forget to save the user**, or you will encounter an "Invalid token" error.

4. **Connect to a Frontend Template**:

   Use one of the one-click deploy buttons above, or clone the source and follow the setup instructions in the
   template's README.

---

### **Deploying Directus on Railway**

Prefer to self-host? You can deploy Directus with the CMS schema pre-loaded directly to Railway.

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/directus-cms?referralCode=b2RDZT&utm_medium=integration&utm_source=template&utm_campaign=generic)

This sets up a hosted Directus instance with the CMS template already applied. Once deployed:

1. Open your Railway project and grab the public URL for your Directus service — this is your `DIRECTUS_URL`.
2. Log in to Directus, go to the **Users Directory**, and open your admin account.
3. Generate a static token for that user — this is your `DIRECTUS_SERVER_TOKEN`.
4. Choose a frontend starter from the table above and follow the setup instructions in its README.

---

### **Using Directus Locally**

## Local Development with CLI

Prefer to run everything locally? You can use Docker and our CLI tool to scaffold and launch a full Directus + frontend
setup.

### 1. Install Docker

Download and install Docker:
[https://www.docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop)

### 2. Scaffold Your Project

Open your terminal and run:

```bash
npx directus-template-cli@latest init
```

Follow the prompts to:

- Choose a project name
- Select a backend template
- Select a frontend framework
- Decide whether to install dependencies automatically

This sets up a local project with Docker-based Directus + frontend integration.

### 3. Complete Directus setup and generate tokens

- This will start Directus on [http://localhost:8055](http://localhost:8055)
- On first launch, you'll be prompted to complete the admin setup
- After setup, generate a static token on your admin account for `DIRECTUS_SERVER_TOKEN`
- Optionally generate a token on the Admin user for `DIRECTUS_ADMIN_TOKEN` (type generation only)

---

## Troubleshooting

### Preview Not Working - Content Security Policy (CSP) Issues

If you encounter CSP errors when using the Visual Editor preview, this is typically due to Content Security Policy
restrictions.

**For Local Docker Setup:** See
[`cms/directus/README.md`](cms/directus/README.md#content-security-policy-csp-and-preview-issues) for configuration
details.

**For Directus Cloud:** You'll need to expose your localhost with HTTPS using a tunneling service (ngrok, localtunnel,
etc.).

**For complete documentation on configuring CSP for the Visual Editor, see the
[official Directus documentation](https://directus.io/docs/guides/content/visual-editor/frontend-library).**

---

## Contributing

Have a bug report, feature request, or question? Please
[open an issue](https://github.com/directus-labs/starters/issues) rather than submitting a pull request directly.

### Repo Structure

```
├── cms/                  # CMS starter templates (Next.js, Nuxt, Astro, SvelteKit)
├── cms-i18n/             # CMS starter templates with i18n support (Next.js, Nuxt)
├── blank/                # Blank starter template
├── _shared/              # Shared files (docker-compose, .env.example)
├── _scripts/             # Internal build/validation scripts
└── .github/              # CI workflows
```

Directories prefixed with `_` or `.` are internal and excluded from the template CLI.

### Validation

Run `node _scripts/validate-templates.js` to check template structure.

**RBAC changes (maintainers):** Edit `_shared/rbac/`, run `pnpm rbac:codegen`, commit outputs. CI enforces with `pnpm rbac:codegen:check`. See [`_shared/rbac/README.md`](_shared/rbac/README.md) for why codegen exists and how it differs from `rbac:sync-licensed` (user upgrade tool).

### Releasing

Each starter is versioned with [Changesets](https://changesets.dev). Nothing is published to npm.

1. In a PR that changes a starter, run `npx changeset`, pick the starters it touches, and describe the change. Breaking changes and upgrade steps go here, since this text becomes the changelog. CI fails if a starter changed without one (`npx changeset --empty` if it needs no release).
2. On `main`, the Release workflow opens a "Version Packages" PR that bumps each starter and writes its `CHANGELOG.md`.
3. Merging that PR tags each bumped starter (`cms-v1.2.0`) and creates its GitHub release.

After adding or renaming a starter, run `npm install` at the root and commit `package-lock.json`. Each starter is an npm workspace, so CI's `npm ci` fails until the lockfile lists it.
