import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { resetStyles, sharedStyles } from '../styles/shared-styles.js';

@customElement('page-terms')
export class PageTerms extends LitElement {
  static override styles = [resetStyles, sharedStyles];

  override render() {
    return html`
      <div class="article">
        <h1>Terms of Service</h1>
        <p><strong>Effective Date:</strong> [DATE]</p>

        <h2>Acceptance of Terms</h2>
        <p>
          By accessing or using Watermelon, you agree to be bound by these
          Terms of Service. If you do not agree to these terms, please do not
          use our services.
        </p>

        <h2>Eligibility</h2>
        <p>
          [Describe who is eligible to use your service, e.g., minimum age
          requirements.]
        </p>

        <h2>User Accounts</h2>
        <p>
          If you create an account, you are responsible for maintaining the
          confidentiality of your sign-in credentials. You agree to provide
          accurate information when registering.
        </p>

        <h2>Acceptable Use</h2>
        <p>You agree not to:</p>
        <p>• Provide false or misleading information</p>
        <p>• Interfere with or disrupt the operation of our services</p>
        <p>• Use the service for any unlawful purpose</p>

        <h2>Data &amp; Privacy</h2>
        <p>
          Your data is collected and handled in accordance with our
          <a href="/privacy/" @click=${this._navigatePrivacy}>Privacy Policy</a>.
        </p>

        <h2>Intellectual Property</h2>
        <p>
          All content on this website is the property of Watermelon and is
          protected by applicable intellectual property laws.
        </p>

        <h2>Limitation of Liability</h2>
        <p>
          Watermelon provides its services "as is" without warranties of any
          kind. We are not liable for any indirect, incidental, or
          consequential damages arising from your use of our services.
        </p>

        <h2>Changes to These Terms</h2>
        <p>
          We may update these Terms of Service from time to time. Changes will
          be posted on this page with an updated effective date. Continued use
          of our services after changes constitutes acceptance of the revised
          terms.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have questions about these Terms of Service, please reach out
          to us at [CONTACT EMAIL].
        </p>
      </div>
    `;
  }

  private _navigatePrivacy(e: Event) {
    e.preventDefault();
    import('../utils/router.js').then(({ navigate }) => navigate('/privacy/'));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-terms': PageTerms;
  }
}
