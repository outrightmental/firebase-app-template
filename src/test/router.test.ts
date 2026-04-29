import { expect } from '@open-wc/testing';
import { matchRoute } from '../utils/router.js';

describe('router', () => {
  it('matches the home route', () => {
    const route = matchRoute('/');
    expect(route).to.not.be.undefined;
    expect(route!.component).to.equal('page-home');
  });

  it('matches the login route', () => {
    const route = matchRoute('/login/');
    expect(route).to.not.be.undefined;
    expect(route!.component).to.equal('page-login');
  });

  it('matches the verify route', () => {
    const route = matchRoute('/verify/');
    expect(route).to.not.be.undefined;
    expect(route!.component).to.equal('page-verify');
  });

  it('matches the profile route', () => {
    const route = matchRoute('/profile/');
    expect(route).to.not.be.undefined;
    expect(route!.component).to.equal('page-profile');
  });

  it('matches the dashboard route', () => {
    const route = matchRoute('/dashboard/');
    expect(route).to.not.be.undefined;
    expect(route!.component).to.equal('page-dashboard');
  });

  it('falls back to home for unknown routes', () => {
    const route = matchRoute('/unknown/');
    expect(route).to.not.be.undefined;
    expect(route!.component).to.equal('page-home');
  });

  /* ---- Legal pages ---- */

  it('matches the privacy route', () => {
    const route = matchRoute('/privacy/');
    expect(route).to.not.be.undefined;
    expect(route!.component).to.equal('page-privacy');
  });

  it('matches the terms route', () => {
    const route = matchRoute('/terms/');
    expect(route).to.not.be.undefined;
    expect(route!.component).to.equal('page-terms');
  });

  /* ---- Admin routes ---- */

  it('matches the admin route', () => {
    const route = matchRoute('/admin/');
    expect(route).to.not.be.undefined;
    expect(route!.component).to.equal('page-admin');
  });

  it('normalizes admin paths without trailing slash', () => {
    const route = matchRoute('/admin');
    expect(route).to.not.be.undefined;
    expect(route!.component).to.equal('page-admin');
  });
});
