# Copilot Instructions for Watermelon

## Project Overview

**Watermelon** is a generic web platform template — a single-page application
(SPA) starting point. Use it as the basis for new web apps. The string
`watermelon` (and `Watermelon`) appears throughout the codebase as a
placeholder name; replace it with your project's name when starting a new
app from this template.

## Tech Stack

- **UI Framework:** Lit 3 (reactive web components with shadow DOM)
- **Language:** TypeScript (strict mode, experimental decorators)
- **Build Tool:** Vite (root: `src/`, output: `dist/`)
- **Backend:** Firebase (Auth with email magic-link, Firestore for data)
- **Hosting:** Firebase Hosting
- **Testing:** `@web/test-runner` + `@open-wc/testing`
- **Analytics:** Google Analytics via `gtag.js`, loaded only after cookie consent
- **Cookie Consent:** `vanilla-cookieconsent` v3

## Build & Development Commands

Always run `npm install` (or `npm ci`) before any other command after a fresh clone.

| Command             | Purpose                            |
|---------------------|------------------------------------|
| `npm install`       | Install dependencies               |
| `npm run dev`       | Start Vite dev server              |
| `npm run build`     | Compile TypeScript then Vite build (`tsc && vite build`) |
| `npm test`          | Run tests via `@web/test-runner`   |
| `npm run preview`   | Preview production build locally   |

- **Node version:** 20 (as used in CI workflows)
- Build output goes to `dist/`. The `src/` directory is the Vite root. Public assets are in `public/`.
- TypeScript must compile cleanly (`tsc`) before Vite build runs. Fix any type errors first.

## Project Layout

```
├── .github/workflows/      # CI/CD: deploy-dev.yml, deploy-prod.yml, pr-preview.yml
├── design/                    # Tech specs, Lit framework guide, analytics docs
├── public/                  # Static assets served by Vite
├── src/
│   ├── index.html           # SPA entry point
│   ├── index.ts             # App bootstrap (consent → analytics → app-shell)
│   ├── components/          # Lit web components (app-shell, nav-bar, page-*, site-footer)
│   ├── services/            # Firebase init, auth, firestore, analytics, consent
│   ├── styles/              # Design tokens and shared CSS (shared-styles.ts)
│   ├── icons/               # SVG icon templates
│   ├── utils/               # Client-side router (History API)
│   └── test/                # Unit & component tests (*.test.ts)
├── firebase.json            # Firebase Hosting & Firestore config
├── firestore.rules          # Firestore security rules
├── firestore.indexes.json   # Firestore composite indexes
├── tsconfig.json            # TypeScript config (strict, experimentalDecorators)
├── vite.config.ts           # Vite config (root: src/, outDir: dist/)
└── web-test-runner.config.mjs # Test runner config (esbuild with tsconfig)
```

## Component Architecture

The app uses a component hierarchy rooted in `<app-shell>`:

```
<app-shell>           ← routing, auth state, theme management
  ├── <nav-bar>       ← sticky header, navigation links, theme switcher
  ├── <page-*>        ← routed page component (one active at a time)
  └── <site-footer>   ← privacy, terms, cookie settings links
```

### Routes

| Component        | Route          | Auth Required |
|------------------|----------------|---------------|
| `page-home`      | `/`            | No            |
| `page-login`     | `/login/`      | No            |
| `page-verify`    | `/verify/`     | No            |
| `page-dashboard` | `/dashboard/`  | Yes           |
| `page-admin`     | `/admin/`      | Admin         |
| `page-profile`   | `/profile/`    | Yes           |
| `page-privacy`   | `/privacy/`    | No            |
| `page-terms`     | `/terms/`      | No            |

`page-dashboard` and `page-admin` are placeholders. Replace or extend them
with your app's domain-specific views.

## Coding Conventions

### Lit Components

- Use `@customElement('component-name')` decorator to register elements.
- Use `@property()` for external/parent-provided data; `@state()` for internal reactive state.
- Use `html` tagged template literals for templates — never `innerHTML`.
- Use `css` tagged template literals for scoped styles.
- Dispatch custom events with `{ bubbles: true, composed: true }` to cross shadow DOM boundaries.
- Import component side-effects (e.g., `import './nav-bar.js';`) to register child elements.

### Theming & Design Tokens

- Design tokens are CSS custom properties defined **only** in `app-shell` via `designTokens` and `darkThemeTokens` from `src/styles/shared-styles.ts`.
- Child components must **not** include `designTokens` — they inherit tokens via CSS custom property cascade through shadow DOM.
- Theme is stored in `localStorage` key `'theme'` with values `'light'` | `'dark'` | `'auto'`.
- Theme is applied via `data-theme` attribute on both `app-shell` and `document.documentElement`.
- Key tokens: `--color-text`, `--color-bg`, `--color-accent`, `--font-family` (Helvetica, sans-serif), `--content-max-width` (650px).

### TypeScript

- Strict mode is enabled. Do not use `any` unless unavoidable.
- `experimentalDecorators: true` and `useDefineForClassFields: false` are required for Lit decorators.
- Module resolution is `bundler`. Use `.js` extensions in import paths (TypeScript resolves `.ts` files from `.js` imports with bundler resolution).

### Firebase & Services

- Firebase app is initialized in `src/services/firebase.ts` (auth, Firestore).
- Auth uses email magic-link (passwordless sign-in) via `src/services/auth.ts`.
- Admin role is stored as `admin: true` in Firestore user profile (`users/{uid}`).
- Cookie consent must be granted before analytics load. Consent is stored in `localStorage` key `'watermelon_analytics_consent'`.

## CI/CD Pipelines

All workflows are in `.github/workflows/`:

- **`deploy-dev.yml`** — Triggers on push to `main`. Runs `npm ci`, `npm run build`, `npm test`, then deploys to Firebase dev project.
- **`deploy-prod.yml`** — Manual workflow (`workflow_dispatch`). Run from the GitHub Actions UI, specifying a branch, tag, or commit SHA to deploy to Firebase production.
- **`pr-preview.yml`** — Triggers on PRs to `main`. Builds with dev secrets and deploys a 72-hour preview channel.

All workflows use Node 20 with npm caching. Firebase config values are
injected via GitHub Secrets as environment variables during build. The
project IDs (`watermelon-dev`, `watermelon-prod`) in the workflow files are
placeholders — replace them with your real Firebase project IDs.

## Firestore Data Model

The template ships with a single collection: `users`. Add domain-specific
collections (and matching security rules in `firestore.rules`) as your app
grows. See `design/LIT_FRAMEWORK.md` for details.

## Customizing the Template

When using this repository as the starting point for a new project:

1. Search the codebase for `watermelon` (case-insensitive) and replace with
   your project's name.
2. Update Firebase project IDs in `.github/workflows/*.yml`.
3. Replace the Google Analytics measurement ID placeholder in
   `src/services/analytics.ts`.
4. Replace the logo and icons under `public/`.
5. Rewrite `page-home.ts`, `page-privacy.ts`, and `page-terms.ts` with your
   real copy.
6. Replace `page-dashboard.ts` and `page-admin.ts` with your real views.
