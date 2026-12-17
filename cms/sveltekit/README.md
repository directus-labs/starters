# SvelteKit CMS Template with Directus Integration

<div align="center">
  <img src="static/images/thumbnail.png" alt="SvelteKit CMS Template Thumbnail" width="800" height="auto" />
</div>

This is a **Sveltekit-based CMS Template** that is fully integrated with [Directus](https://directus.io/), offering
a headless CMS solution for managing and delivering content seamlessly. The template leverages modern technologies like
**Tailwind CSS**, and **Shadcn components**, providing a complete and scalable starting
point for building CMS-powered web applications.

## **Features**

- **SvelteKit file based routing**: Uses the latest Next.js routing architecture for layouts and dynamic routes.
- **Full Directus Integration**: Directus API integration for fetching and managing relational data.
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

Directus allows you to work on unpublished content using **Draft Mode**. This Sveltekit template is configured to support
Directus Draft Mode out of the box, enabling live previews of unpublished or draft content as you make changes.

### **Content Versioning in Directus 12**

In Directus 12, the published content version is called `published` (formerly `main`), and every versioned item
automatically gets a `draft` version. Published items are locked in the Studio — edits happen on the draft version and
are promoted to publish. This template handles both keys: preview URLs with `version=published` (or the legacy
`version=main`) load the live content, while `version=draft` (or any custom version key) fetches that version from the
API.

### **Live Preview Setup**

[Directus Live Preview](https://docs.directus.io/guides/content/live-preview)

- Preview URLs use `{{$preview_base_url}}`. Set **Settings → Project → Live Preview → Preview Base URL** per environment (defaults to `http://localhost:3000`). See [`../../directus/README.md`](../../directus/README.md#live-preview-host-preview-base-url).
- If you customize a collection's Preview URL, keep `preview=true` alongside `version={{$version}}`. The site only loads content versions in preview mode; a `version` param on its own shows the published content.
- Keep Directus `CONTENT_SECURITY_POLICY_DIRECTIVES__FRAME_SRC` matched to that site origin.
- This app sets `frame-ancestors` to include your Directus URL (`PUBLIC_DIRECTUS_URL`).
- **For Local Development**: CSP for embedding is in Directus `.env.example`.
- **For Directus Cloud**: Use HTTPS for the site and set Preview Base URL + `FRAME_SRC` accordingly. See the [main README troubleshooting section](../../README.md#preview-not-working---content-security-policy-csp-issues).

---

## **Getting Started**

### Prerequisites

To set up this template, ensure you have the following:

- **Node.js** (16.x or newer)
- **npm** or **pnpm**
- Access to a **Directus** instance ([cloud or self-hosted](../../README.md))

## ⚠️ Directus Setup Instructions

For instructions on setting up Directus, choose one of the following:

- [Setting up Directus Cloud](https://github.com/directus-labs/starters?tab=readme-ov-file#using-directus-with-a-cloud-instance-recommended)
- [Setting up Directus Self-Hosted](https://github.com/directus-labs/starters?tab=readme-ov-file#using-directus-locally)

## 🚀 One-Click Deploy

You can instantly deploy this template using Vercel or Cloudflare:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/directus-labs/starters/tree/main/cms/sveltekit&env=PUBLIC_DIRECTUS_URL,PUBLIC_SITE_URL,DIRECTUS_SERVER_TOKEN,PUBLIC_ENABLE_VISUAL_EDITING)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/directus-labs/starters/tree/main/cms/sveltekit)

> **Cloudflare:** the build reads your Directus settings, so during setup add `PUBLIC_DIRECTUS_URL`, `PUBLIC_SITE_URL` and
> `DIRECTUS_SERVER_TOKEN` under **Build variables** as well as **Variables and secrets**. To deploy from your machine
> instead, log in with `npx wrangler login` and run `WORKERS_CI=1 pnpm run build && npx wrangler deploy`. To preview locally, run
> `WORKERS_CI=1 pnpm run build && npx wrangler dev`. Put the settings in `.env`: the build reads it, and Wrangler uses it too unless a `.dev.vars` file exists.

---

> ⚡️ **This SvelteKit starter is pre-configured for Vercel and Cloudflare Workers.**
>
> To deploy on Netlify:
>
> 1. Run: `pnpm add -D @sveltejs/adapter-netlify`
> 2. In `svelte.config.js`, swap the adapter line:
>    ```js
>    import adapter from '@sveltejs/adapter-netlify';
>    // import adapter from '@sveltejs/adapter-vercel';
>    ```
> 3. Commit and redeploy manually.

---

### **Environment Variables**

To get started, you need to configure environment variables. Follow these steps:

1. **Copy the example environment file:**

   ```bash
   cp .env.example .env
   ```

2. **Update the following variables in your `.env` file:**
   - **`PUBLIC_DIRECTUS_URL`**: URL of your Directus instance.
   - **`PUBLIC_SITE_URL`**: The public URL of your site. This is used for SEO metadata and blog post routing.
   - **`DIRECTUS_SERVER_TOKEN`**: Static token from your Directus **admin account** (created during first-launch onboarding). Used server-side for preview, draft content, and form submissions. With a licensed instance, you can instead use a token from a user assigned only the **Content - Live Preview** and **Forms - Submission** policies.
   - **`DIRECTUS_ADMIN_TOKEN`**: Admin token for local type generation only. Never used at runtime.
   - **`PUBLIC_ENABLE_VISUAL_EDITING`**: Visual editing is enabled by default. Set to `false` to disable.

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
3. When prompted, enter your Directus admin token (with permissions to read system collections like `directus_fields`), or set it ahead of time via the `DIRECTUS_ADMIN_TOKEN` environment variable for non-interactive runs (e.g., CI).

> **Note:** The type generation requires an admin token with permissions to read system collections like `directus_fields`. You can either provide the admin token interactively when prompted, or set it via the `DIRECTUS_ADMIN_TOKEN` environment variable (e.g., `DIRECTUS_ADMIN_TOKEN=your_token pnpm run generate:types`) to run without a TTY.

## Folder Structure

```
src/
├── app.d.ts
├── app.html                                    # Main app.html
├── fonts.css
├── globals.css
├── lib
│   ├── components
│   │   ├── blocks                              # Block builder elements
│   │   │   ├── BaseBlock.svelte
│   │   │   ├── Button.svelte
│   │   │   ├── ButtonGroup.svelte
│   │   │   ├── Form.svelte
│   │   │   ├── Gallery.svelte
│   │   │   ├── Hero.svelte
│   │   │   ├── Posts.svelte
│   │   │   ├── Pricing.svelte
│   │   │   ├── PricingCard.svelte
│   │   │   └── RichText.svelte
│   │   ├── forms                               # Dynamic Forms
│   │   │   ├── DynamicForm.svelte
│   │   │   ├── FormBuilder.svelte
│   │   │   ├── FormField.svelte
│   │   │   └── fields
│   │   │       ├── CheckBoxGroupField.svelte
│   │   │       ├── FileUploadField.svelte
│   │   │       ├── RadioGroup.svelte
│   │   │       └── SelectField.svelte
│   │   ├── layout                              # General Layout
│   │   │   ├── Footer.svelte
│   │   │   ├── LightSwitch.svelte
│   │   │   ├── NavigationBar.svelte
│   │   │   └── PageBuilder.svelte
│   │   ├── shared
│   │   │   └── DirectusImage.svelte            # Image Component for all assets from Directus
│   │   └── ui                                  # ShadCn and custom components
│   │       ├── Container.svelte
│   │       ├── Form.svelte
│   │       ├── Headline.svelte
│   │       ├── SearchModal.svelte
│   │       ├── ShareDialog.svelte
│   │       ├── Tagline.svelte
│   │       ├── Text.svelte
│   │       ├── Title.svelte
│   │       ├── badge
│   │       │   ├── badge.svelte
│   │       │   └── index.ts
│   │       ├── button
│   │       │   ├── button.svelte
│   │       │   └── index.ts
│   │       ├── checkbox
│   │       │   ├── checkbox.svelte
│   │       │   └── index.ts
│   │       ├── collapsible
│   │       │   └── index.ts
│   │       ├── command
│   │       │   ├── command-dialog.svelte
│   │       │   ├── command-empty.svelte
│   │       │   ├── command-group.svelte
│   │       │   ├── command-input.svelte
│   │       │   ├── command-item.svelte
│   │       │   ├── command-link-item.svelte
│   │       │   ├── command-list.svelte
│   │       │   ├── command-separator.svelte
│   │       │   ├── command-shortcut.svelte
│   │       │   ├── command.svelte
│   │       │   └── index.ts
│   │       ├── dialog
│   │       │   ├── dialog-content.svelte
│   │       │   ├── dialog-description.svelte
│   │       │   ├── dialog-footer.svelte
│   │       │   ├── dialog-header.svelte
│   │       │   ├── dialog-overlay.svelte
│   │       │   ├── dialog-portal.svelte
│   │       │   ├── dialog-title.svelte
│   │       │   └── index.ts
│   │       ├── dropdown-menu
│   │       │   ├── dropdown-menu-checkbox-item.svelte
│   │       │   ├── dropdown-menu-content.svelte
│   │       │   ├── dropdown-menu-group-heading.svelte
│   │       │   ├── dropdown-menu-item.svelte
│   │       │   ├── dropdown-menu-label.svelte
│   │       │   ├── dropdown-menu-radio-group.svelte
│   │       │   ├── dropdown-menu-radio-item.svelte
│   │       │   ├── dropdown-menu-separator.svelte
│   │       │   ├── dropdown-menu-shortcut.svelte
│   │       │   ├── dropdown-menu-sub-content.svelte
│   │       │   ├── dropdown-menu-sub-trigger.svelte
│   │       │   └── index.ts
│   │       ├── form
│   │       │   ├── form-button.svelte
│   │       │   ├── form-description.svelte
│   │       │   ├── form-element-field.svelte
│   │       │   ├── form-field-errors.svelte
│   │       │   ├── form-field.svelte
│   │       │   ├── form-fieldset.svelte
│   │       │   ├── form-label.svelte
│   │       │   ├── form-legend.svelte
│   │       │   └── index.ts
│   │       ├── input
│   │       │   ├── index.ts
│   │       │   └── input.svelte
│   │       ├── label
│   │       │   ├── index.ts
│   │       │   └── label.svelte
│   │       ├── radio-group
│   │       │   ├── index.ts
│   │       │   ├── radio-group-item.svelte
│   │       │   └── radio-group.svelte
│   │       ├── select
│   │       │   ├── index.ts
│   │       │   ├── select-content.svelte
│   │       │   ├── select-group-heading.svelte
│   │       │   ├── select-item.svelte
│   │       │   ├── select-scroll-down-button.svelte
│   │       │   ├── select-scroll-up-button.svelte
│   │       │   ├── select-separator.svelte
│   │       │   └── select-trigger.svelte
│   │       ├── separator
│   │       │   ├── index.ts
│   │       │   └── separator.svelte
│   │       ├── textarea
│   │       │   ├── index.ts
│   │       │   └── textarea.svelte
│   │       └── tooltip
│   │           ├── index.ts
│   │           └── tooltip-content.svelte
│   ├── directus
│   │   ├── directus-utils.ts
│   │   ├── directus.ts
│   │   ├── fetchers.ts                             # All Directus API queries
│   │   ├── forms.ts
│   │   └── generateDirectusTypes.ts
│   ├── types
│   │   └── directus-schema.ts
│   ├── utils.ts
│   └── zodSchemaBuilder.ts
└── routes
    ├── +layout.server.ts
    ├── +layout.svelte
    ├── [...permalink]                              # Dynamic page routes
    │   ├── +page.server.ts
    │   └── +page.svelte
    ├── api
    │   ├── draft
    │   │   └── +server.ts
    │   └── search
    │       └── +server.ts
    └── blog
        └── [slug]                                  # /blog route
            ├── +page.server.ts
            └── +page.svelte
```

---
