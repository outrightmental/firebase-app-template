/**
 * Consent service — manages the cookie-consent modal and persists the
 * user's analytics preference in localStorage.
 *
 * Uses the vanilla-cookieconsent library for the UI.
 * See: https://github.com/orestbida/cookieconsent
 */

import * as CookieConsent from 'vanilla-cookieconsent';
import { initAnalytics } from './analytics.js';
import type { ThemeMode } from '../components/app-shell.js';

const CONSENT_STORAGE_KEY = 'watermelon_analytics_consent';

export type ConsentValue = 'granted' | 'denied';

/* ------------------------------------------------------------------ */
/*  localStorage helpers                                               */
/* ------------------------------------------------------------------ */

export function getStoredConsent(): ConsentValue | null {
  const value = localStorage.getItem(CONSENT_STORAGE_KEY);
  if (value === 'granted' || value === 'denied') return value;
  return null;
}

function setStoredConsent(value: ConsentValue): void {
  localStorage.setItem(CONSENT_STORAGE_KEY, value);
}

export function clearStoredConsent(): void {
  localStorage.removeItem(CONSENT_STORAGE_KEY);
}

/* ------------------------------------------------------------------ */
/*  Consent → Analytics bridge                                         */
/* ------------------------------------------------------------------ */

function applyConsent(value: ConsentValue): void {
  setStoredConsent(value);
  if (value === 'granted') {
    initAnalytics();
  }
}

/* ------------------------------------------------------------------ */
/*  Public API                                                         */
/* ------------------------------------------------------------------ */

/**
 * Initialise the cookie-consent modal. Should be called once on app
 * start (e.g. from index.ts).
 *
 * If the user has already consented the modal won't appear and
 * analytics will be activated immediately.
 */
export function initConsent(): void {
  // If user previously granted consent, activate analytics immediately
  const stored = getStoredConsent();
  if (stored === 'granted') {
    initAnalytics();
  }

  CookieConsent.run({
    guiOptions: {
      consentModal: {
        layout: 'box inline',
        position: 'bottom center',
      },
      preferencesModal: {
        layout: 'box',
      },
    },

    categories: {
      necessary: {
        enabled: true,
        readOnly: true,
      },
      analytics: {
        enabled: false,
        readOnly: false,
        autoClear: {
          cookies: [{ name: /^_ga/ }],
        },
      },
    },

    language: {
      default: 'en',
      translations: {
        en: {
          consentModal: {
            title: 'We value your privacy',
            description:
              'We use analytics to understand how visitors interact with our site. ' +
              'Analytics are production-only and collect no personally identifiable information (PII) — ' +
              'only anonymized events such as page views and feature usage. ' +
              'You can review the tracked events in our documentation. ' +
              'You may change your preference at any time via the "Cookie Settings" link.',
            acceptAllBtn: 'Accept analytics',
            acceptNecessaryBtn: 'Decline',
            showPreferencesBtn: 'Manage preferences',
          },
          preferencesModal: {
            title: 'Cookie Preferences',
            acceptAllBtn: 'Accept all',
            acceptNecessaryBtn: 'Reject all',
            savePreferencesBtn: 'Save preferences',
            sections: [
              {
                title: 'Strictly Necessary',
                description:
                  'These are essential for the site to function (e.g. authentication tokens). They cannot be disabled.',
              },
              {
                title: 'Analytics',
                description:
                  'We use Google Analytics to collect anonymized usage data. ' +
                  'No personally identifiable information is collected. ' +
                  'Tracked events include page views and feature interactions. ' +
                  'See our analytics documentation for the full list of events.',
                linkedCategory: 'analytics',
              },
            ],
          },
        },
      },
    },

    onConsent: () => {
      if (CookieConsent.acceptedCategory('analytics')) {
        applyConsent('granted');
      } else {
        applyConsent('denied');
      }
    },

    onChange: () => {
      if (CookieConsent.acceptedCategory('analytics')) {
        applyConsent('granted');
      } else {
        applyConsent('denied');
        // Reload to fully remove analytics scripts when revoked
        window.location.reload();
      }
    },
  });
}

/**
 * Open the preferences modal so the user can change their choice.
 */
export function showConsentPreferences(): void {
  CookieConsent.showPreferences();
}

/**
 * Sync the cookie consent modal's appearance to the current theme mode.
 *
 * vanilla-cookieconsent uses the CSS class `cc--darkmode` on
 * `document.documentElement` to switch to its dark colour scheme.
 * Call this whenever the app theme changes so the modal always matches.
 *
 * For `'auto'` mode the class is set according to the OS
 * `prefers-color-scheme` media query at the time of the call. The caller
 * is responsible for re-calling (or using the returned cleanup function)
 * when the system preference changes.
 */
export function syncConsentTheme(mode: ThemeMode): void {
  const isDark =
    mode === 'dark' ||
    (mode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('cc--darkmode', isDark);
}
