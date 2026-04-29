import { fixture, html, expect } from '@open-wc/testing';
import '../components/nav-bar.js';
import type { NavBar } from '../components/nav-bar.js';

describe('nav-bar', () => {
  let el: NavBar;

  beforeEach(async () => {
    el = await fixture<NavBar>(html`<nav-bar></nav-bar>`);
  });

  it('is defined as a custom element', () => {
    expect(customElements.get('nav-bar')).to.exist;
  });

  it('renders a shadow root', () => {
    expect(el.shadowRoot).to.exist;
  });

  it('renders the logo image', () => {
    const img = el.shadowRoot!.querySelector('.logo img') as HTMLImageElement;
    expect(img).to.exist;
    expect(img.alt).to.equal('Watermelon');
  });

  it('shows only Login link when logged out', () => {
    const links = el.shadowRoot!.querySelectorAll('.desktop-nav a');
    const labels = Array.from(links).map((a) => a.textContent?.trim());
    expect(labels).to.include('Login');
    expect(labels).to.not.include('Home');
    expect(labels).to.not.include('Dashboard');
    expect(labels).to.not.include('Admin');
  });

  it('does not show avatar button when logged out', () => {
    const avatar = el.shadowRoot!.querySelector('.avatar-button');
    expect(avatar).to.not.exist;
  });

  it('shows avatar button and Dashboard link when logged in', async () => {
    el.user = { uid: 'u1', email: 'test@example.com' } as import('firebase/auth').User;
    await el.updateComplete;

    const links = el.shadowRoot!.querySelectorAll('.desktop-nav a');
    const labels = Array.from(links).map((a) => a.textContent?.trim());
    expect(labels).to.include('Dashboard');
    expect(labels).to.not.include('Home');
    expect(labels).to.not.include('Profile');
    expect(labels).to.not.include('Login');

    const avatar = el.shadowRoot!.querySelector('.avatar-button');
    expect(avatar).to.exist;
    expect((avatar as HTMLButtonElement).getAttribute('aria-label')).to.equal('Profile');
  });

  it('shows Profile link in mobile nav when logged in', async () => {
    el.user = { uid: 'u1', email: 'test@example.com' } as import('firebase/auth').User;
    await el.updateComplete;

    const mobileLinks = el.shadowRoot!.querySelectorAll('.mobile-nav a');
    const labels = Array.from(mobileLinks).map((a) => a.textContent?.trim());
    expect(labels).to.include('Profile');
  });

  it('does not show Profile link in mobile nav when logged out', () => {
    const mobileLinks = el.shadowRoot!.querySelectorAll('.mobile-nav a');
    const labels = Array.from(mobileLinks).map((a) => a.textContent?.trim());
    expect(labels).to.not.include('Profile');
  });

  it('shows Admin link when user is admin', async () => {
    el.user = { uid: 'u1', email: 'admin@example.com' } as import('firebase/auth').User;
    el.isAdmin = true;
    await el.updateComplete;

    const links = el.shadowRoot!.querySelectorAll('.desktop-nav a');
    const labels = Array.from(links).map((a) => a.textContent?.trim());
    expect(labels).to.include('Admin');
  });

  it('renders the hamburger button', () => {
    const btn = el.shadowRoot!.querySelector('.hamburger');
    expect(btn).to.exist;
  });

  it('toggles mobile nav on hamburger click', async () => {
    const btn = el.shadowRoot!.querySelector('.hamburger') as HTMLButtonElement;
    const mobileNav = el.shadowRoot!.querySelector('.mobile-nav');
    expect(mobileNav!.classList.contains('open')).to.be.false;

    btn.click();
    await el.updateComplete;

    const mobileNavAfter = el.shadowRoot!.querySelector('.mobile-nav');
    expect(mobileNavAfter!.classList.contains('open')).to.be.true;
  });

});
