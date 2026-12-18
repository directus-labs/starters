# directus-simple-ecommerce-starter

## 1.0.2

### Patch Changes

- ec9bd4c: Update Directus to v12.7.0 and move the CMS templates off the extensions that 12.7 replaces.
  
  - Every starter runs `directus/directus:12.7.0`.
  - The CMS frontends use `@directus/sdk` 27.
  - Hero layout, form field type and redirect response code use the core Card Select interface. The `@directus-labs/card-select-interfaces` extension is no longer installed.
  - The AI Ghostwriter and AI Image Generator flows are back on posts, built on the core AI Text and AI Image operations. They use the provider keys in Settings → AI. They ship inactive, so a new project stays within the core tier's 5 active flows and doesn't show a button that fails until a key is added.
- 4873f91: Turn on `CACHE_SCHEMA_FREEZE_ENABLED` in every starter. Directus reuses its in-memory schema instead of copying it on every request, which makes API reads noticeably faster. Existing `.env` files pick it up too, since the compose file defaults it to `true`.

## 1.0.1

### Patch Changes

- 0a06977: Update Directus to 12.6.1 (#149).

## 1.0.0

First release in starters, moved over from directus-templates and re-exported for Directus 12 (#142). A simple eCommerce template for products, orders, and customers.
