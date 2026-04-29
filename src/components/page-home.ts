import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { resetStyles, sharedStyles } from '../styles/shared-styles.js';

@customElement('page-home')
export class PageHome extends LitElement {
  static override styles = [
    resetStyles,
    sharedStyles,
    css`
      p {
        font-size: 1.5rem;
        margin-bottom: 1rem;
      }
    `,
  ];

  override render() {
    return html`
      <div class="article">
        <h1>Welcome to Watermelon</h1>
        <div>
          <p>This is a placeholder homepage. Replace this copy with your product's tagline and value proposition.</p>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-home': PageHome;
  }
}
