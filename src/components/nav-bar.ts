import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { navigate } from '../utils/router.js';
import { avatarIcon } from '../icons/avatar-icon.js';
import { showConsentPreferences } from '../services/consent.js';
import type { User } from 'firebase/auth';

@customElement('nav-bar')
export class NavBar extends LitElement {
  static override styles = [
    css`
      :host {
        display: block;
      }

      /* ---- Sticky header ---- */
      .site-header {
        position: sticky;
        top: 0;
        z-index: 1000;
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        background: var(--color-header-bg);
        border-bottom: 1px solid var(--color-border);
        transition: box-shadow 0.2s ease;
      }

      .site-header.scrolled {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      /* ---- Inner flex container ---- */
      .header-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 16px;
        height: var(--header-height, 64px);
      }

      /* ---- Logo ---- */
      .logo {
        display: flex;
        align-items: center;
        text-decoration: none;
      }

      .logo img {
        height: 36px;
        width: auto;
      }

      /* ---- Right section (nav + controls) ---- */
      .right-section {
        display: flex;
        align-items: center;
        gap: 24px;
      }

      /* ---- Desktop nav ---- */
      .desktop-nav {
        display: flex;
        gap: 24px;
      }

      .desktop-nav a,
      .mobile-nav a {
        text-decoration: none;
        font-weight: 500;
        font-size: 1rem;
        color: var(--color-text);
        cursor: pointer;
        padding-bottom: 2px;
        border-bottom: 2px solid transparent;
        transition: opacity 0.15s ease;
        font-family: var(--font-family);
      }

      .desktop-nav a:hover,
      .mobile-nav a:hover {
        opacity: 0.7;
      }

      .desktop-nav a.active,
      .mobile-nav a.active {
        color: var(--color-accent);
        border-bottom: 2px solid var(--color-accent);
      }

      /* ---- Right-side controls ---- */
      .controls {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      /* ---- Avatar button ---- */
      .avatar-button {
        display: flex;
        align-items: center;
        justify-content: center;
        background: none;
        border: 1px solid var(--color-border);
        border-radius: 50%;
        cursor: pointer;
        padding: 4px;
        color: var(--color-text);
        line-height: 1;
        transition: background 0.15s ease;
      }

      .avatar-button:hover {
        background: rgba(128, 128, 128, 0.1);
      }

      .avatar-button.active {
        color: var(--color-accent);
        border-color: var(--color-accent);
      }

      .hamburger {
        display: none;
        font-size: 22px;
        background: none;
        border: none;
        cursor: pointer;
        padding: 4px;
        color: var(--color-text);
        line-height: 1;
      }

      /* ---- Mobile nav ---- */
      .mobile-nav {
        display: none;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
        background: var(--color-bg);
        border-bottom: 1px solid var(--color-border);
        transition: all 0.2s ease;
      }

      .mobile-nav.open {
        display: flex;
      }

      /* ---- Responsive breakpoint ---- */
      @media (max-width: 768px) {
        .desktop-nav {
          display: none;
        }

        .hamburger {
          display: block;
        }
      }
    `,
  ];

  @property({ attribute: false }) user: User | null = null;
  @property({ type: Boolean }) isAdmin = false;
  @property({ type: String }) route = '/';

  @state() private _mobileOpen = false;
  @state() private _scrolled = false;

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('scroll', this._onScroll);
    document.addEventListener('click', this._onDocumentClick);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener('scroll', this._onScroll);
    document.removeEventListener('click', this._onDocumentClick);
  }

  private _onScroll = () => {
    const scrolled = window.scrollY > 10;
    if (scrolled !== this._scrolled) {
      this._scrolled = scrolled;
    }
  };

  private _onDocumentClick = () => {};

  private _toggleMobile() {
    this._mobileOpen = !this._mobileOpen;
  }

  private _navigate(e: Event, path: string) {
    e.preventDefault();
    this._mobileOpen = false;
    navigate(path);
  }

  private _isActive(path: string): boolean {
    if (path === '/') return this.route === '/';
    return this.route.startsWith(path);
  }

  private _navLinks() {
    const links: Array<{ href: string; label: string }> = [];

    if (this.user) {
      links.push({ href: '/dashboard/', label: 'Dashboard' });
    }

    if (!this.user) {
      links.push({ href: '/login/', label: 'Login' });
    }

    if (this.isAdmin) {
      links.push({ href: '/admin/', label: 'Admin' });
    }

    return links;
  }

  private _openCookieSettings(e: Event) {
    e.preventDefault();
    showConsentPreferences();
  }

  override render() {
    const links = this._navLinks();

    return html`
      <header class="site-header ${this._scrolled ? 'scrolled' : ''}">
        <div class="header-inner">

          <!-- Logo -->
          <a href="/" class="logo" @click=${(e: Event) => this._navigate(e, '/')}>
            <img src="/images/watermelon-logo.png" alt="Watermelon" />
          </a>

          <!-- Right: nav + controls -->
          <div class="right-section">
            <nav class="desktop-nav">
              ${links.map(
                (l) => html`
                  <a
                    href=${l.href}
                    class=${this._isActive(l.href) ? 'active' : ''}
                    @click=${(e: Event) => this._navigate(e, l.href)}
                  >${l.label}</a>
                `,
              )}
            </nav>

            <div class="controls">
              ${this.user ? html`
                <button
                  class="avatar-button ${this._isActive('/profile/') ? 'active' : ''}"
                  @click=${(e: Event) => this._navigate(e, '/profile/')}
                  aria-label="Profile"
                >${avatarIcon}</button>
              ` : ''}

              <button
                class="hamburger"
                @click=${() => this._toggleMobile()}
                aria-label=${this._mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded=${this._mobileOpen}
              >☰</button>
            </div>
          </div>

        </div>

        <!-- Mobile nav -->
        <nav class="mobile-nav ${this._mobileOpen ? 'open' : ''}">
          ${this.user ? html`
            <a
              href="/profile/"
              class=${this._isActive('/profile/') ? 'active' : ''}
              @click=${(e: Event) => this._navigate(e, '/profile/')}
            >Profile</a>
          ` : ''}
          ${links.map(
            (l) => html`
              <a
                href=${l.href}
                class=${this._isActive(l.href) ? 'active' : ''}
                @click=${(e: Event) => this._navigate(e, l.href)}
              >${l.label}</a>
            `,
          )}
          <a href="#" @click=${(e: Event) => this._openCookieSettings(e)}>Cookie Settings</a>
      </nav>
      </header>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'nav-bar': NavBar;
  }
}
