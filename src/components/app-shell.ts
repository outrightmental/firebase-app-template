import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { designTokens, darkThemeTokens, resetStyles } from '../styles/shared-styles.js';
import { matchRoute } from '../utils/router.js';
import { onAuthStateChanged } from '../services/auth.js';
import { isAdmin, createUserProfile } from '../services/firestore.js';
import { syncConsentTheme } from '../services/consent.js';
import type { User } from 'firebase/auth';
export type ThemeMode = 'light' | 'dark' | 'auto';

import './nav-bar.js';
import './page-home.js';
import './page-login.js';
import './page-verify.js';
import './page-profile.js';
import './page-dashboard.js';
import './page-admin.js';

const VALID_THEMES = new Set<string>(['light', 'dark', 'auto']);
import './page-privacy.js';
import './page-terms.js';
import './site-footer.js';

@customElement('app-shell')
export class AppShell extends LitElement {
  static override styles = [
    resetStyles,
    designTokens,
    darkThemeTokens,
    css`
      :host {
        display: block;
        text-align: center;
        font: var(--font-size-body) var(--font-family);
        color: var(--color-text);
        line-height: 1;
        background: var(--color-bg);
        min-height: 100vh;
      }

      .page-content {
        padding: var(--content-padding);
      }

      @media (max-width: 768px) {
        .page-content {
          padding: 40px 20px;
        }
      }
    `,
  ];

  @state() private _route = '';
  @state() private _user: User | null = null;
  @state() private _isAdmin = false;
  @state() private _theme: ThemeMode = 'auto';
  private _unsubAuth?: () => void;
  private _adminCheckUid: string | null = null;
  private _darkModeQuery?: MediaQueryList;
  private _onDarkModeChange?: (e: MediaQueryListEvent) => void;

  override connectedCallback(): void {
    super.connectedCallback();
    this._route = window.location.pathname;
    window.addEventListener('popstate', this._onRouteChange);

    const saved = localStorage.getItem('theme');
    this._theme = VALID_THEMES.has(saved ?? '') ? (saved as ThemeMode) : 'auto';
    this._applyTheme(this._theme);

    this.addEventListener('theme-changed', this._onThemeChanged);

    this._unsubAuth = onAuthStateChanged((user) => {
      this._user = user as User | null;
      this._isAdmin = false;
      if (user) {
        const uid = (user as User).uid;
        this._adminCheckUid = uid;
        createUserProfile(uid, user.email ?? '').catch(console.error);
        isAdmin(uid).then((result) => {
          if (this._adminCheckUid === uid) {
            this._isAdmin = result;
          }
        }).catch(() => {
          if (this._adminCheckUid === uid) {
            this._isAdmin = false;
          }
        });
      } else {
        this._adminCheckUid = null;
      }
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener('popstate', this._onRouteChange);
    this.removeEventListener('theme-changed', this._onThemeChanged);
    this._unsubAuth?.();
    if (this._darkModeQuery && this._onDarkModeChange) {
      this._darkModeQuery.removeEventListener('change', this._onDarkModeChange);
    }
  }

  private _onRouteChange = () => {
    this._route = window.location.pathname;
  };

  private _onThemeChanged = (e: Event) => {
    const detail = (e as CustomEvent<{ theme: ThemeMode }>).detail;
    this._theme = detail.theme;
    this._applyTheme(this._theme);
  };

  private _applyTheme(mode: ThemeMode) {
    if (mode === 'auto') {
      this.removeAttribute('data-theme');
      document.documentElement.removeAttribute('data-theme');
    } else {
      this.setAttribute('data-theme', mode);
      document.documentElement.setAttribute('data-theme', mode);
    }
    localStorage.setItem('theme', mode);
    this._syncConsentTheme(mode);
  }

  private _syncConsentTheme(mode: ThemeMode): void {
    // Remove any existing system-preference listener before re-evaluating.
    if (this._darkModeQuery && this._onDarkModeChange) {
      this._darkModeQuery.removeEventListener('change', this._onDarkModeChange);
      this._darkModeQuery = undefined;
      this._onDarkModeChange = undefined;
    }

    syncConsentTheme(mode);

    // For 'auto' mode keep the modal in sync when the OS preference changes.
    if (mode === 'auto') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = (e: MediaQueryListEvent) => {
        document.documentElement.classList.toggle('cc--darkmode', e.matches);
      };
      mq.addEventListener('change', onChange);
      this._darkModeQuery = mq;
      this._onDarkModeChange = onChange;
    }
  }

  override render() {
    const route = matchRoute(this._route);
    return html`
      <nav-bar
        .user=${this._user}
        .isAdmin=${this._isAdmin}
        .route=${this._route}
      ></nav-bar>
      <div class="page-content">
        ${this._renderPage(route?.component ?? 'page-home', route?.params)}
      </div>
      <site-footer></site-footer>
    `;
  }

  private _renderPage(component: string, _params?: Record<string, string>) {
    /* Admin pages require authentication + admin role */
    const adminComponents = new Set([
      'page-admin',
    ]);
    if (adminComponents.has(component)) {
      if (!this._user) return html`<page-login></page-login>`;
      if (!this._isAdmin)
        return html`<div style="padding:2rem"><p>Access denied. Admin privileges required.</p></div>`;
    }

    switch (component) {
      case 'page-privacy':
        return html`<page-privacy></page-privacy>`;
      case 'page-terms':
        return html`<page-terms></page-terms>`;
      case 'page-login':
        return html`<page-login></page-login>`;
      case 'page-verify':
        return html`<page-verify></page-verify>`;
      case 'page-profile':
        return this._user
          ? html`<page-profile .user=${this._user} .theme=${this._theme}></page-profile>`
          : html`<page-login></page-login>`;
      case 'page-dashboard':
        return this._user
          ? html`<page-dashboard .user=${this._user}></page-dashboard>`
          : html`<page-login></page-login>`;
      case 'page-admin':
        return html`<page-admin .user=${this._user}></page-admin>`;
      default:
        return html`<page-home></page-home>`;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-shell': AppShell;
  }
}
