import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { resetStyles, sharedStyles } from '../styles/shared-styles.js';

@customElement('page-privacy')
export class PagePrivacy extends LitElement {
  static override styles = [resetStyles, sharedStyles];

  override render() {
    return html`
      <div class="article">
        <h1>Privacy Policy</h1>
        <p><strong>Effective Date:</strong> [DATE]</p>

        <h2>Introduction</h2>
        <p>
          Watermelon ("we," "us," or "our") is committed to protecting your
          privacy. This Privacy Policy explains how we collect, use, and
          safeguard your information when you use our website and services.
        </p>

        <h2>Information We Collect</h2>
        <p>
          [Replace this section with a description of the data your application
          collects from users.]
        </p>

        <h2>How We Use Your Information</h2>
        <p>
          [Replace this section with the purposes for which you process user
          data.]
        </p>

        <h2>Cookies &amp; Analytics</h2>
        <p>
          We use Google Analytics to collect anonymized usage data. Analytics
          are loaded only after the user grants explicit consent via the
          cookie consent modal. No personally identifiable information is
          collected.
        </p>

        <h2>Data Security</h2>
        <p>
          We follow industry best practices to protect your data. Access to
          user data is restricted to authorized members of our team.
        </p>

        <h2>Your Rights</h2>
        <p>
          You may have rights under applicable data protection laws (such as
          GDPR or CCPA), including the right to access, correct, or delete
          your personal data. To exercise these rights, contact us using the
          information below.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Changes will be
          posted on this page with an updated effective date.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, please reach out to
          us at [CONTACT EMAIL].
        </p>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-privacy': PagePrivacy;
  }
}
