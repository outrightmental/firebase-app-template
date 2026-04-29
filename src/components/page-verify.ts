import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { resetStyles, sharedStyles } from '../styles/shared-styles.js';
import { completeSignIn } from '../services/auth.js';
import { navigate } from '../utils/router.js';

const friendlyErrors: Record<string, string> = {
  'auth/invalid-action-code': 'This sign-in link has expired or has already been used. Please request a new one.',
  'auth/expired-action-code': 'This sign-in link has expired. Please request a new one.',
};

function friendlyMessage(err: unknown): string {
  const msg = (err as Error).message ?? '';
  for (const [code, friendly] of Object.entries(friendlyErrors)) {
    if (msg.includes(code)) return friendly;
  }
  return msg;
}

@customElement('page-verify')
export class PageVerify extends LitElement {
  static override styles = [
    resetStyles,
    sharedStyles,
    css`
      .error-box {
        background: color-mix(in srgb, var(--color-accent) 12%, var(--color-bg));
        border: 1px solid var(--color-accent);
        color: var(--color-text);
        border-radius: 8px;
        padding: 1rem 1.25rem;
        margin-top: 1rem;
        text-align: left;
        line-height: 1.5;
      }

      .error-box a {
        color: inherit;
        font-weight: 600;
      }
    `,
  ];

  @state() private _error = '';

  override async firstUpdated() {
    try {
      const user = await completeSignIn();
      if (user) {
        navigate('/dashboard/');
      } else {
        this._error = 'Unable to verify sign-in link. It may be invalid or expired.';
      }
    } catch (err) {
      this._error = friendlyMessage(err);
    }
  }

  override render() {
    return html`
      <div class="article">
        ${this._error
          ? html`
            <h1>Sign-in failed</h1>
            <div class="error-box">
              <p>${this._error}</p>
              <p><a href="/login/" @click=${(e: Event) => { e.preventDefault(); navigate('/login/'); }}>Back to login</a></p>
            </div>`
          : html`
            <h1>Verifying…</h1>
            <p>Please wait while we verify your sign-in link.</p>`}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-verify': PageVerify;
  }
}
