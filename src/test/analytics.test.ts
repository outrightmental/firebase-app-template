import { expect } from '@open-wc/testing';
import {
  initAnalytics,
  trackEvent,
  trackPageView,
  isAnalyticsActive,
} from '../services/analytics.js';

describe('analytics', () => {
  it('exports the expected public API', () => {
    expect(typeof initAnalytics).to.equal('function');
    expect(typeof trackEvent).to.equal('function');
    expect(typeof trackPageView).to.equal('function');
    expect(typeof isAnalyticsActive).to.equal('function');
  });

  it('is not active before initialisation', () => {
    // Module state may persist across tests, but on first load
    // analytics should not be active.
    expect(isAnalyticsActive()).to.equal(false);
  });

  it('trackEvent is a safe no-op when analytics is not initialised', () => {
    // Should not throw even without initialisation
    expect(() => trackEvent('test_event', { foo: 'bar' })).to.not.throw();
  });

  it('trackPageView is a safe no-op when analytics is not initialised', () => {
    expect(() => trackPageView('/test')).to.not.throw();
  });
});
