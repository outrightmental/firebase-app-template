import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { resetStyles, sharedStyles } from '../styles/shared-styles.js';
import { sendSignInLink } from '../services/auth.js';

@customElement('page-login')
export class PageLogin extends LitElement {
  static override styles = [
    resetStyles,
    sharedStyles,
    css`
      input {
        font-size: 1rem;
        padding: 0.5rem;
        border: 1px solid var(--color-border);
        font-family: var(--font-family);
        width: 100%;
        max-width: 320px;
        box-sizing: border-box;
        background: var(--color-bg);
        color: var(--color-text);
      }

      button {
        font-size: 1rem;
        padding: 0.5rem 1.5rem;
        margin-top: 1rem;
        background: var(--color-accent);
        color: #fff;
        border: none;
        cursor: pointer;
        font-family: var(--font-family);
      }

      button:hover {
        background: var(--color-btn-hover-bg);
      }

      button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }

      .message {
        margin-top: 1rem;
        font-size: 1rem;
      }

      .error {
        color: red;
      }
    `,
  ];

  @state() private _email = '';
  @state() private _loading = false;
  @state() private _sent = false;
  @state() private _error = '';

  private async _handleSubmit(e: Event) {
    e.preventDefault();
    if (!this._email) return;
    this._loading = true;
    this._error = '';
    try {
      await sendSignInLink(this._email);
      this._sent = true;
    } catch (err) {
      this._error = (err as Error).message;
    } finally {
      this._loading = false;
    }
  }

  override render() {
    return html`
      <div class="article">
        <h1>Sign In</h1>
        ${this._sent
          ? html`<p class="message">Check your email for a sign-in link.</p>`
          : html`
              <form @submit=${this._handleSubmit}>
                <p>Enter your email to receive a magic sign-in link.</p>
                <input
                  type="email"
                  placeholder="you@example.com"
                  .value=${this._email}
                  @input=${(e: InputEvent) => (this._email = (e.target as HTMLInputElement).value)}
                  required
                />
                <br />
                <button type="submit" ?disabled=${this._loading}>
                  ${this._loading ? 'Sending…' : 'Send Magic Link'}
                </button>
              </form>
              ${this._error ? html`<p class="message error">${this._error}</p>` : ''}
            `}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-login': PageLogin;
  }
}
