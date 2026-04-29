import 'vanilla-cookieconsent/dist/cookieconsent.css';
import { initConsent, syncConsentTheme } from './services/consent.js';
import type { ThemeMode } from './components/app-shell.js';

// Sync the consent-modal theme *before* showing the modal so first-time
// visitors immediately see the correct light / dark appearance.
export const VALID_THEMES = new Set<ThemeMode>(['light', 'dark', 'auto']);

export function getStoredThemeMode(): ThemeMode {
  const saved = localStorage.getItem('theme');
  if (!saved) {
    return 'auto';
  }
  return VALID_THEMES.has(saved as ThemeMode) ? (saved as ThemeMode) : 'auto';
}

syncConsentTheme(getStoredThemeMode());
initConsent();

import('./components/app-shell.js').catch((err) => {
  console.error('[watermelon] app-shell failed to load:', err);
  document.body.insertAdjacentHTML(
    'afterbegin',
    `<p style="padding:2rem;color:red">Failed to load app: ${err?.message ?? err}</p>`,
  );
});
