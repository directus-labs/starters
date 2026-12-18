# Next.js CMS Template with Directus Integration & i18n Support

<div align="center">
  <img src="public/images/thumbnail.png" alt="Next.js CMS Template with i18n Thumbnail" width="800" height="auto" />
</div>

This is a **Next.js-based CMS Template with Internationalization (i18n) support** that is fully integrated with
[Directus](https://directus.io/), offering a CMS solution for managing and delivering multilingual content seamlessly.
The template leverages modern technologies like the **Next.js App Router**, **Tailwind CSS**, **Shadcn components**, and
**built-in i18n support**, providing a complete and scalable starting point for building multilingual CMS-powered web
applications.

> **Note**: This is the i18n-enabled version of the Next.js CMS template. For a single-language version, see the
> [standard Next.js CMS template](../../cms/nextjs/README.md).

> **License required**: See the [cms-i18n README](../README.md) for Directus setup.

## **Features**

- **Next.js App Router**: Uses the latest Next.js routing architecture for layouts and dynamic routes.
- **Internationalization (i18n)**: Built-in support for multiple languages with locale-based routing, automatic
  translation fetching from Directus, and language switcher component.
- **Full Directus Integration**: Directus API integration for fetching and managing relational data with translation
  support.
- **Locale-Aware Content**: Automatic content translation based on URL locale prefixes (e.g., `/en/`, `/es/`) with
  fallback to default locale.
- **Tailwind CSS**: Fully integrated for rapid UI styling.
- **TypeScript**: Ensures type safety and reliable code quality.
- **Shadcn Components**: Pre-built, customizable UI components for modern design systems.
- **ESLint & Prettier**: Enforces consistent code quality and formatting.
- **Dynamic Page Builder**: A page builder interface for creating and customizing CMS-driven pages.
- **Preview Mode**: Built-in draft/live preview for editing unpublished content.
- **Optimized Dependency Management**: Project is set up with **pnpm** for faster and more efficient package management.

---

## **Draft Mode in Directus and Live Preview**

### **Draft Mode Overview**

Directus allows you to work on unpublished content using **Draft Mode**. This Next.js template is configured to support
Directus Draft Mode out of the box, enabling live previews of unpublished or draft content as you make changes.

### **Content Versioning in Directus 12**

In Directus 12, the published content version is called `published` (formerly `main`), and every versioned item
automatically gets a `draft` version. Published items are locked in the Studio — edits happen on the draft version and
are promoted to publish. This template handles both: preview URLs with `version=published` load the live content (no extra API call needed),
while `version=draft` (or any custom version key) fetches that version from the API.

### **Live Preview Setup**

[Directus Live Preview](https://docs.directus.io/guides/content/live-preview)

- Preview URLs use `{{$preview_base_url}}`. Set **Settings → Project → Live Preview → Preview Base URL** per environment (defaults to `http://localhost:3000`).
- If you customize a collection's Preview URL, keep `preview=true` alongside `version={{$version}}`. The site only loads content versions in preview mode; a `version` param on its own shows the published content.
- Keep Directus `CONTENT_SECURITY_POLICY_DIRECTIVES__FRAME_SRC` matched to that site origin.
- Studio opens the default-locale path. Use the **language switcher** in the preview iframe to view other locales.
- **For Local Development**: CSP for embedding is in Directus `.env.example`. This app’s `frame-ancestors` must include your Directus URL (`NEXT_PUBLIC_DIRECTUS_URL`).
- **For Directus Cloud**: Use HTTPS for the site and set Preview Base URL + `FRAME_SRC` accordingly.

---

## **Internationalization (i18n)**

This template includes built-in internationalization support with locale-based routing, automatic translation fetching
from Directus, and a language switcher component. The i18n schema (languages collection, translation tables, etc.) is
included in the Directus template located in `../directus/template/`. Apply it to your Directus instance using the
[Directus Template CLI](https://github.com/directus/template-cli):

```bash
npx directus-template-cli@latest apply <path-to-template>
```

---

## **Getting Started**

### Prerequisites

To set up this template, ensure you have the following:

- **Node.js** (22.23.4 or newer — Oct 2026 security release)
- **npm** or **pnpm**
- Access to a **Directus** instance ([cloud or self-hosted](../../README.md))

## ⚠️ Directus Setup Instructions

For instructions on setting up Directus, choose one of the following:

- [Setting up Directus Cloud](https://github.com/directus-labs/starters?tab=readme-ov-file#using-directus-with-a-cloud-instance-recommended)
- [Setting up Directus Self-Hosted](https://github.com/directus-labs/starters?tab=readme-ov-file#using-directus-locally)

## 🚀 One-Click Deploy

You can instantly deploy this template using one of the following platforms:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/directus-labs/starters/tree/main/cms-i18n/nextjs&env=NEXT_PUBLIC_DIRECTUS_URL,NEXT_PUBLIC_SITE_URL,DIRECTUS_SERVER_TOKEN,NEXT_PUBLIC_ENABLE_VISUAL_EDITING)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/directus-labs/starters&branch=main&create_from_path=cms-i18n/nextjs)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/directus-labs/starters/tree/main/cms-i18n/nextjs)

> **Cloudflare:** the build reads your Directus settings, so during setup add `NEXT_PUBLIC_DIRECTUS_URL`, `NEXT_PUBLIC_SITE_URL` and
> `DIRECTUS_SERVER_TOKEN` under **Build variables** as well as **Variables and secrets**. To deploy from your machine
> instead, log in with `npx wrangler login` and run `pnpm run deploy`.

### **Environment Variables**

To get started, you need to configure environment variables. Follow these steps:

1. **Copy the example environment file:**

   ```bash
   cp .env.example .env
   ```

2. **Update the following variables in your `.env` file:**

   - **`NEXT_PUBLIC_DIRECTUS_URL`**: URL of your Directus instance.
   - **`DIRECTUS_SERVER_TOKEN`**: Server-side token for accessing content, preview, and form submissions. Use the token
     from your Directus **admin account** (created during first-launch onboarding). With a licensed instance, you can
     instead use a token from a user assigned only the **Content - Live Preview** and **Forms - Submission** policies.
   - **`DIRECTUS_ADMIN_TOKEN`**: Admin token for local type generation only. Never used at runtime.
   - **`NEXT_PUBLIC_SITE_URL`**: The public URL of your site. This is used for SEO metadata and blog post routing.
   - **`NEXT_PUBLIC_ENABLE_VISUAL_EDITING`**: Visual editing is enabled by default. Set to `false` to disable.

The form API limits multipart request size and field count. Add rate limiting or bot protection at your hosting edge before
launching a public form.

## **Running the Application**

### Local Development

1. Install dependencies:

   ```bash
   pnpm install
   ```

   _(You can also use `npm install` if you prefer.)_

   **Note for npm users:** This project uses pnpm workspaces. If you're using npm instead, you'll need to:
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   npm install
   ```
   npm doesn't support pnpm's `workspace:` protocol, so you must remove `pnpm-lock.yaml` before running `npm install`. The project will generate a `package-lock.json` instead.

2. Start the development server:

   ```bash
   pnpm run dev
   ```

3. Visit [http://localhost:3000](http://localhost:3000).

## Generate Directus Types

This repository includes a [utility](https://www.npmjs.com/package/directus-sdk-typegen) to generate TypeScript types
for your Directus schema.

#### Usage

1. Ensure your `.env` file is configured as described above.
2. Run the following command:
   ```bash
   pnpm run generate:types
   ```

## Folder Structure

```
src/
├── app/                              # Next.js App Router and APIs
│   ├── blog/                         # Blog-related routes
│   │   ├── [slug]/                   # Dynamic blog post route
│   │   │   └── page.tsx
│   ├── [permalink]/                  # Dynamic page route
│   │   └── page.tsx
│   ├── api/                          # API routes for draft/live preview and search
│   │   ├── draft/                    # Routes for draft previews
│   │   │   └── route.ts
│   │   ├── search/                   # Routes for search functionality
│   │   │   └── route.ts
│   ├── layout.tsx                    # Shared layout for all routes
├── components/                       # Reusable components
│   ├── blocks/                       # CMS blocks (Hero, Gallery, etc.)
│   │   └── ...
│   ├── forms/                        # Form components
│   │   ├── DynamicForm.tsx           # Renders dynamic forms with validation
│   │   ├── FormBuilder.tsx           # Manages form lifecycles and submission
│   │   ├── FormField.tsx             # Renders individual form fields dynamically
│   │   └── fields/                   # Form fields components
│   │   └── ...
│   ├── layout/                       # Layout components
│   │   ├── Footer.tsx
│   │   ├── NavigationBar.tsx
│   │   └── PageBuilder.tsx           # Assembles blocks into pages
│   ├── shared/                       # Shared utilities
│   │   └── DirectusImage.tsx         # Renders images from Directus
│   ├── ui/                           # Shadcn and other base UI components
│   │   └── ...
├── lib/                              # Utility and global logic
│   ├── directus/                     # Directus utilities
│   │   ├── directus.ts               # Directus client setup
│   │   ├── fetchers.ts               # API fetchers with i18n support
│   │   ├── forms.ts                  # Directus form handling
│   │   ├── generateDirectusTypes.ts  # Generates Directus types
│   │   └── directus-utils.ts         # General Directus helpers
│   ├── i18n/                         # i18n configuration and utilities
│   │   ├── config.ts                 # Locale configuration
│   │   ├── utils.ts                  # Locale path utilities
│   │   └── server.ts                 # Server-side i18n utilities
│   ├── zodSchemaBuilder.ts           # Zod validation schemas
├── middleware.ts                     # Next.js middleware for locale detection
├── styles/                           # Global styles
│   └── ...
├── types/                            # TypeScript types
│   └── directus-schema.ts            # Directus-generated types
```

---
