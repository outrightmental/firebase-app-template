# Lit Framework Architecture

> This document describes the architecture of the **Watermelon** template — a
> single-page application (SPA) starting point built with Lit web components,
> TypeScript, Vite, and Firebase.

---

## Overview

The application is built with:

| Layer | Technology |
|-------|-----------|
| **UI Framework** | [Lit 3](https://lit.dev/) — reactive web components |
| **Language** | TypeScript |
| **Build Tool** | [Vite](https://vitejs.dev/) |
| **Backend** | Firebase (Auth, Firestore) |
| **Hosting** | Firebase Hosting |
| **Testing** | [@web/test-runner](https://modern-web.dev/docs/test-runner/overview/) + [@open-wc/testing](https://open-wc.org/docs/testing/testing-package/) |

---

## Project Structure

```
src/
├── index.html                  # SPA entry point
├── index.ts                    # Bootstrap — initialises consent then lazy-loads app-shell
├── vite-env.d.ts               # Vite/TypeScript ambient types
│
├── components/                 # Lit web components
│   ├── app-shell.ts            # Root component — routing, auth state, theme
│   ├── nav-bar.ts              # Sticky header with navigation and theme switcher
│   ├── site-footer.ts          # Footer links (Privacy, Terms, Cookie Settings)
│   ├── page-home.ts            # Public homepage (placeholder)
│   ├── page-login.ts           # Email magic-link sign-in form
│   ├── page-verify.ts          # Magic-link verification handler
│   ├── page-dashboard.ts       # Authenticated landing page (placeholder)
│   ├── page-admin.ts           # Admin landing page (placeholder)
│   ├── page-profile.ts         # User profile + theme settings
│   ├── page-privacy.ts         # Privacy policy (placeholder copy)
│   └── page-terms.ts           # Terms of service (placeholder copy)
│
├── icons/
│   ├── avatar-icon.ts          # SVG icon for the profile button
│   └── theme-icons.ts          # SVG icon templates for theme switcher
│
├── services/                   # Framework-agnostic service modules
│   ├── firebase.ts             # Firebase app initialisation (auth, db exports)
│   ├── auth.ts                 # Email magic-link auth helpers
│   ├── firestore.ts            # Firestore data access (user profiles, admin helpers)
│   ├── analytics.ts            # Google Analytics conditional loader
│   └── consent.ts              # Cookie-consent modal (vanilla-cookieconsent)
│
├── styles/
│   └── shared-styles.ts        # Design tokens, dark-theme tokens, CSS reset, shared styles
│
├── utils/
│   └── router.ts               # Client-side router (History API, static + dynamic routes)
│
└── test/                       # Unit & component tests
    ├── router.test.ts
    ├── consent.test.ts
    ├── analytics.test.ts
    ├── page-home.test.ts
    └── nav-bar.test.ts
```

---

## Component Architecture

### Root: `<app-shell>`

The `<app-shell>` component is the application's root element, rendered from
`src/index.html`. It manages:

- **Routing** — listens for `popstate` events and calls `matchRoute()` to map
  the URL to a page component.
- **Auth state** — subscribes to `onAuthStateChanged` from Firebase Auth and
  stores the current `User` in `@state()`.
- **Admin detection** — checks the Firestore user profile for `admin: true`
  after login.
- **Theming** — applies `data-theme` attribute (`light` | `dark` | `auto`) to
  both the component host and `document.documentElement`, persisting the
  choice in `localStorage`.

```text
<app-shell>
  ├── <nav-bar>           (sticky header, theme switcher, responsive mobile menu)
  ├── <page-*>            (routed page component)
  └── <site-footer>       (privacy, terms, cookie settings links)
</app-shell>
```

### Page Components

Each route is handled by a dedicated page component:

| Component        | Route          | Auth Required | Description |
|------------------|----------------|---------------|-------------|
| `page-home`      | `/`            | No            | Public landing page |
| `page-login`     | `/login/`      | No            | Email input → magic link |
| `page-verify`    | `/verify/`     | No            | Processes the magic-link callback |
| `page-dashboard` | `/dashboard/`  | Yes           | Authenticated landing page |
| `page-admin`     | `/admin/`      | Admin         | Admin landing page |
| `page-profile`   | `/profile/`    | Yes           | User profile and theme settings |
| `page-privacy`   | `/privacy/`    | No            | Privacy policy |
| `page-terms`     | `/terms/`      | No            | Terms of service |

`page-dashboard` and `page-admin` ship as minimal placeholders — extend or
replace them with your domain-specific views.

### Shared Navigation: `<nav-bar>`

- Responsive (desktop nav links + hamburger menu for mobile)
- Renders links conditionally based on auth state and admin role
- Theme selector dropdown (Light / Dark / System)
- Dispatches `theme-changed` custom event (bubbles + composed)

### Footer: `<site-footer>`

- Links to Privacy Policy, Terms of Service, and Cookie Settings
- Uses the `navigate()` utility for SPA-style navigation

---

## Lit Patterns Used

### Reactive Properties and State

- **`@property()`** — external data passed from parent components (e.g.
  `user`, `isAdmin`, `route`, `theme` on `<nav-bar>`).
- **`@state()`** — internal component state that triggers re-renders (e.g.
  `_loading`, `_error`).

### Declarative Templates

All rendering uses Lit's `html` tagged template literals. No `innerHTML`
assignment is used anywhere in the codebase.

### Scoped Styles

Each component defines its styles via the static `styles` property using
Lit's `css` tagged template literal. Styles are scoped to the component's
shadow DOM.

### Design Tokens (Theming)

Design tokens are defined as CSS custom properties in
`src/styles/shared-styles.ts`:

- `designTokens` — light theme (default)
- `darkThemeTokens` — overrides for `[data-theme='dark']`

Only `<app-shell>` includes the token definitions. Child components reference
the CSS custom properties, which cascade through shadow DOM boundaries.

### Custom Events

Components communicate upward through custom events with `bubbles: true` and
`composed: true`:

```ts
this.dispatchEvent(
  new CustomEvent('theme-changed', {
    detail: { theme: mode },
    bubbles: true,
    composed: true,
  }),
);
```

### Lifecycle Hooks

- **`connectedCallback()`** — subscribe to events, initialise state
- **`disconnectedCallback()`** — clean up event listeners and subscriptions
- **`firstUpdated()`** — used by `<page-verify>` to auto-process the magic
  link

---

## Routing

The router (`src/utils/router.ts`) is a lightweight custom solution using the
History API:

1. **Static routes** — an array of `{ path, component }` objects matched
   exactly.
2. **Dynamic routes** — regex patterns with named parameters. The template
   ships with no dynamic routes; add them as your app grows.
3. **Fallback** — unmatched routes render `<page-home>`.

Navigation is handled by the `navigate()` function which calls
`history.pushState()` and dispatches a `popstate` event. Components use
`<a href="..." @click=${(e) => this._navigate(e, path)}>` to intercept clicks
and navigate without full page reloads.

---

## Firebase Integration

### Authentication (Magic Link)

Flow:

1. User enters email on `<page-login>` → `sendSignInLink()` sends a
   magic-link email via Firebase Auth.
2. Email is stored in `localStorage` (`watermelon_email_for_sign_in`) for
   verification.
3. User clicks the link → lands on `/verify/` → `<page-verify>` calls
   `completeSignIn()`.
4. On success, redirects to `/dashboard/`.

### Firestore Data Model

```
users/{uid}
  - email: string
  - admin: boolean
  - createdAt: timestamp
  - lastLoginAt: timestamp
```

The template ships with only the `users` collection. Add your domain-specific
collections (and their security rules in `firestore.rules`) as needed.

### Analytics

Google Analytics is loaded conditionally — only after the user grants
consent via the cookie-consent modal. The analytics service
(`src/services/analytics.ts`) provides `trackEvent()` and `trackPageView()`
helpers that are safe no-ops when analytics have not been initialised.
Replace the placeholder `GA_MEASUREMENT_ID` with your real Google Analytics
ID before going to production.

### Cookie Consent

Uses `vanilla-cookieconsent` v3. Consent is persisted in `localStorage`
(`watermelon_analytics_consent`). The consent modal is initialised in
`src/index.ts` before the app shell loads, ensuring it works even if Firebase
is misconfigured.

---

## State Management

State is managed at the component level using Lit's built-in reactive
system:

- **Auth state** — `<app-shell>` subscribes to `onAuthStateChanged` and
  passes the `User` object down to child components via properties.
- **Admin state** — resolved asynchronously after login via `isAdmin()` and
  stored in `<app-shell>`.
- **Theme state** — persisted in `localStorage`, applied via `data-theme`
  attribute, and synchronised across components via the `theme-changed`
  event.
- **Page data** — load in each page component's lifecycle hooks.

This approach follows Lit's recommended pattern of top-down data flow with
events for child-to-parent communication.

---

## Build & Development

```bash
# Install dependencies
npm install

# Start development server (Vite)
npm run dev

# Type-check and build for production
npm run build

# Run tests
npm test

# Preview production build
npm run preview
```

### Production Build

`npm run build` runs `tsc && vite build`, producing an optimised bundle in
`dist/`. Vite handles code splitting, tree-shaking, and asset hashing.

---

## Testing

Tests use `@web/test-runner` with `@open-wc/testing` (Chai assertions) and
`esbuild` for TypeScript compilation.

### Running Tests

```bash
npm test
```

### Test Categories

- **Unit tests** — pure function testing for router, consent helpers, and
  analytics API
- **Component tests** — Lit component rendering using `fixture()` from
  `@open-wc/testing`

### Test Runner Configuration

The `web-test-runner.config.mjs` configures esbuild with the project's
`tsconfig.json` to support TypeScript decorators (`@customElement`,
`@state`, `@property`):

```js
import { esbuildPlugin } from '@web/dev-server-esbuild';

export default {
  files: 'src/test/**/*.test.ts',
  nodeResolve: true,
  plugins: [
    esbuildPlugin({
      ts: true,
      tsconfig: './tsconfig.json',
    }),
  ],
};
```
