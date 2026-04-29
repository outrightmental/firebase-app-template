/**
 * Analytics service — conditionally loads Google Analytics (gtag.js)
 * only when the user has granted analytics consent.
 *
 * Public API:
 *   initAnalytics()  – load the GA script and configure the measurement ID
 *   trackEvent()     – send a custom event
 *   trackPageView()  – send a page_view event
 */

// Replace with your Google Analytics measurement ID before going to production.
const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';

let _initialized = false;

/* ------------------------------------------------------------------ */
/*  gtag helper                                                        */
/* ------------------------------------------------------------------ */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function gtag(...args: any[]): void {
  // @ts-expect-error – dataLayer is a global array used by gtag.js
  (window.dataLayer = window.dataLayer || []).push(arguments); // eslint-disable-line prefer-rest-params
}

/* ------------------------------------------------------------------ */
/*  Public API                                                         */
/* ------------------------------------------------------------------ */

/**
 * Load the Google Analytics script and configure the measurement ID.
 * Safe to call multiple times — only the first call has an effect.
 */
export function initAnalytics(): void {
  if (_initialized) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);

  _initialized = true;
}

/**
 * Send a custom analytics event.
 *
 * @param name   – event name (e.g. `'sign_up'`)
 * @param params – optional event parameters
 */
export function trackEvent(
  name: string,
  params?: Record<string, unknown>,
): void {
  if (!_initialized) return;
  gtag('event', name, params);
}

/**
 * Record a page view for the given path.
 */
export function trackPageView(path?: string): void {
  if (!_initialized) return;
  gtag('event', 'page_view', {
    page_path: path ?? window.location.pathname,
  });
}

/**
 * Returns true if analytics have been initialised in this session.
 */
export function isAnalyticsActive(): boolean {
  return _initialized;
}
