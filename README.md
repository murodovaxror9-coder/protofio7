# React + TypeScript + Vite

## Portfolio content

All content lives in `src/data/*` and `src/i18n/translations.ts` (Uzbek + English).

- **Projects:** `src/data/otherProjects.ts`. Each project has a `category`
  (`fullstack` / `web` / `game`, used by the filter buttons), optional `url`
  (live demo) and `repo`, and `featured: true` for the badge.
- **Services:** `src/data/services.ts` lists the cards; their text is under
  `services.items` in `translations.ts`.
- **Certificates:** `src/data/certificates.ts`; images go in
  `public/certificates/` (WebP, 1320px wide).
  Leave out `verifyUrl` if the issuer has no verification page.
- **Recommendations:** add real quotes to `src/data/testimonials.ts` with
  `approvedForPublication: true` after the author agrees. Empty list shows an
  invitation to send feedback, never sample quotes.
- **Currently learning / hero stats / experience dates:** `src/data/learning.ts`,
  `src/data/stats.ts`, and `experience.*.period` in `translations.ts`.
- **Contact form:** posts to the `/api/send-telegram` serverless function. Set
  `TELEGRAM_CONTACT_BOT_TOKEN` / `TELEGRAM_CONTACT_CHAT_ID` in Vercel's
  Environment Variables (never with a `VITE_` prefix). The API validates email
  format and field lengths and drops submissions that fill the hidden honeypot.

Run `npm run dev` to preview, `npm run build` to compile, and `npm run lint` to lint.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
