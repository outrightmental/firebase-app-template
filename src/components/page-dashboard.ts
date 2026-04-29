import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles, sharedStyles } from '../styles/shared-styles.js';
import type { User } from 'firebase/auth';

@customElement('page-dashboard')
export class PageDashboard extends LitElement {
  static override styles = [resetStyles, sharedStyles];

  @property({ attribute: false }) user: User | null = null;

  override render() {
    return html`
      <div class="article">
        <h1>Dashboard</h1>
        <p>Welcome${this.user?.email ? `, ${this.user.email}` : ''}.</p>
        <p>This is a placeholder authenticated page. Replace with your app's main user view.</p>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-dashboard': PageDashboard;
  }
}
