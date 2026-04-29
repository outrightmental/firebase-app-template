# Analytics Events & Privacy

## Overview

Watermelon uses **Google Analytics** (gtag.js) to collect anonymized usage
data. Analytics are **production-only** and are loaded **only after the user
explicitly grants consent** via the cookie consent modal.

No personally identifiable information (PII) is ever collected.

## Consent Flow

1. On first visit (or when consent history is absent), a cookie consent modal
   is displayed.
2. The user may **accept** or **decline** analytics.
3. The choice is stored in `localStorage` under the key
   `watermelon_analytics_consent` (`"granted"` or `"denied"`).
4. Users can change their preference at any time via the **Cookie Settings**
   link in the navigation bar.
5. When consent is revoked the page reloads so that all analytics scripts are
   fully removed from the current session.

## Tracked Events

| Event Name   | Description                        | Parameters           |
|--------------|------------------------------------|----------------------|
| `page_view`  | Recorded on each route change      | `page_path`          |

Additional custom events may be added using `trackEvent(name, params)` from
`src/services/analytics.ts`. All events follow the same consent gate — they
are only recorded when the user has granted consent.

## What Is **Not** Collected

- No names, email addresses, or other PII
- No IP-based geolocation beyond country level (handled by GA defaults)
- No cross-site tracking or advertising identifiers
- No data is collected until the user opts in

## Technical Reference

| File | Purpose |
|------|---------|
| `src/services/analytics.ts` | GA loading, `initAnalytics()`, `trackEvent()`, `trackPageView()` |
| `src/services/consent.ts` | Cookie consent modal setup, localStorage helpers |
| `src/index.ts` | Entry point — initialises consent on app start |
| `src/components/nav-bar.ts` | Contains the "Cookie Settings" link |

## Library

Cookie consent UI is provided by
[vanilla-cookieconsent](https://github.com/orestbida/cookieconsent) (v3).
