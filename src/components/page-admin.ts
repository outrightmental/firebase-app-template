import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles, sharedStyles } from '../styles/shared-styles.js';
import type { User } from 'firebase/auth';

@customElement('page-admin')
export class PageAdmin extends LitElement {
  static override styles = [resetStyles, sharedStyles];

  @property({ attribute: false }) user: User | null = null;

  override render() {
    return html`
      <div class="article">
        <h1>Admin</h1>
        <p>Signed in as ${this.user?.email ?? 'admin'}.</p>
        <p>This is a placeholder admin page. Replace with your app's admin views.</p>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-admin': PageAdmin;
  }
}
