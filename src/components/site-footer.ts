import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { navigate } from '../utils/router.js';
import { showConsentPreferences } from '../services/consent.js';

@customElement('site-footer')
export class SiteFooter extends LitElement {
  static override styles = [
    css`
      :host {
        display: block;
        margin-top: 3rem;
        padding: 1.5rem 0;
        text-align: center;
        font-size: 0.75rem;
        color: var(--color-muted);
        font-family: var(--font-family);
      }

      a {
        color: var(--color-muted);
        text-decoration: none;
        margin: 0 0.5rem;
      }

      a:hover {
        color: var(--color-text);
      }
    `,
  ];

  private _navigate(e: Event, path: string) {
    e.preventDefault();
    navigate(path);
  }

  private _openCookieSettings(e: Event) {
    e.preventDefault();
    showConsentPreferences();
  }

  override render() {
    return html`
      <a href="/privacy/" @click=${(e: Event) => this._navigate(e, '/privacy/')}>Privacy Policy</a>
      <a href="/terms/" @click=${(e: Event) => this._navigate(e, '/terms/')}>Terms of Service</a>
      <a href="#" @click=${(e: Event) => this._openCookieSettings(e)}>Cookie Settings</a>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'site-footer': SiteFooter;
  }
}
