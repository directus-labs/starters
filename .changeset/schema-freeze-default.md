---
"directus-blank-starter": patch
"directus-cms-starter": patch
"directus-cms-i18n-starter": patch
"directus-help-center-starter": patch
"directus-simple-crm-starter": patch
"directus-simple-ecommerce-starter": patch
---

Turn on `CACHE_SCHEMA_FREEZE_ENABLED` in every starter. Directus reuses its in-memory schema instead of copying it on every request, which makes API reads noticeably faster. Existing `.env` files pick it up too, since the compose file defaults it to `true`.
