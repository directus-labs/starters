# Changelog

## 1.1.2

### Patch Changes

- ec9bd4c: Update Directus to v12.7.0 and move the CMS templates off the extensions that 12.7 replaces.
  
  - Every starter runs `directus/directus:12.7.0`.
  - The CMS frontends use `@directus/sdk` 27.
  - Hero layout, form field type and redirect response code use the core Card Select interface. The `@directus-labs/card-select-interfaces` extension is no longer installed.
  - The AI Ghostwriter and AI Image Generator flows are back on posts, built on the core AI Text and AI Image operations. They use the provider keys in Settings → AI. They ship inactive, so a new project stays within the core tier's 5 active flows and doesn't show a button that fails until a key is added.
- 4873f91: Turn on `CACHE_SCHEMA_FREEZE_ENABLED` in every starter. Directus reuses its in-memory schema instead of copying it on every request, which makes API reads noticeably faster. Existing `.env` files pick it up too, since the compose file defaults it to `true`.

## 1.1.1

### Patch Changes

- 0a06977: Update Directus to 12.6.1 (#149).
- 0a06977: Licensed Team users read only profile fields on `directus_users` (no `auth_data`), and `EMAIL_TRANSPORT` defaults to `sendmail` so notifications no longer fail with a 500 when it's unset (#144).

## [1.1.0](https://github.com/directus-labs/starters/compare/blank-v1.0.1...blank-v1.1.0) (2026-08-12)


### Features

* **v12:** Directus foundation ([#121](https://github.com/directus-labs/starters/issues/121)) ([7cd8651](https://github.com/directus-labs/starters/commit/7cd86516248c3fffc33bd91427d871f8a7ce8058))

## [1.0.1](https://github.com/directus-labs/starters/compare/blank-v1.0.0...blank-v1.0.1) (2026-05-13)


### Bug Fixes

* use refresh token cookie domain env var ([#118](https://github.com/directus-labs/starters/issues/118)) ([6a9d6fa](https://github.com/directus-labs/starters/commit/6a9d6fafcdf92a5e092a44ae83c75ae397bc75c0))
