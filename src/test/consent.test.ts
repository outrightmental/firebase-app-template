import { expect } from '@open-wc/testing';
import { getStoredConsent, clearStoredConsent, syncConsentTheme } from '../services/consent.js';

const CONSENT_STORAGE_KEY = 'watermelon_analytics_consent';

describe('consent – localStorage helpers', () => {
  afterEach(() => {
    localStorage.removeItem(CONSENT_STORAGE_KEY);
  });

  it('returns null when no consent has been stored', () => {
    localStorage.removeItem(CONSENT_STORAGE_KEY);
    expect(getStoredConsent()).to.be.null;
  });

  it('returns "granted" when localStorage value is "granted"', () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, 'granted');
    expect(getStoredConsent()).to.equal('granted');
  });

  it('returns "denied" when localStorage value is "denied"', () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, 'denied');
    expect(getStoredConsent()).to.equal('denied');
  });

  it('returns null for unexpected localStorage values', () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, 'maybe');
    expect(getStoredConsent()).to.be.null;
  });

  it('clearStoredConsent removes the key', () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, 'granted');
    clearStoredConsent();
    expect(localStorage.getItem(CONSENT_STORAGE_KEY)).to.be.null;
  });
});

describe('consent – syncConsentTheme', () => {
  afterEach(() => {
    document.documentElement.classList.remove('cc--darkmode');
  });

  it('adds cc--darkmode class when mode is "dark"', () => {
    syncConsentTheme('dark');
    expect(document.documentElement.classList.contains('cc--darkmode')).to.be.true;
  });

  it('removes cc--darkmode class when mode is "light"', () => {
    document.documentElement.classList.add('cc--darkmode');
    syncConsentTheme('light');
    expect(document.documentElement.classList.contains('cc--darkmode')).to.be.false;
  });

  it('sets cc--darkmode based on system preference when mode is "auto"', () => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    syncConsentTheme('auto');
    expect(document.documentElement.classList.contains('cc--darkmode')).to.equal(prefersDark);
  });
});
