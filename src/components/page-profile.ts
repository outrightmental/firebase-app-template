import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { resetStyles, sharedStyles } from '../styles/shared-styles.js';
import { signOut } from '../services/auth.js';
import { navigate } from '../utils/router.js';
import { lightModeIcon, darkModeIcon, autoModeIcon, checkIcon } from '../icons/theme-icons.js';
import type { User } from 'firebase/auth';
import type { ThemeMode } from './app-shell.js';

@customElement('page-profile')
export class PageProfile extends LitElement {
  static override styles = [
    resetStyles,
    sharedStyles,
    css`
      button {
        font-size: 1rem;
        padding: 0.5rem 1.5rem;
        margin-top: 0.5rem;
        background: var(--color-accent);
        color: #fff;
        border: none;
        cursor: pointer;
        font-family: var(--font-family);
      }

      button:hover {
        background: var(--color-btn-hover-bg);
      }

      button.secondary {
        background: var(--color-muted);
      }

      .setting-row {
        display: flex;
        align-items: center;
        gap: 1rem;
        justify-content: left;
        padding: 0;
      }

      .setting-row .label {
        font-size: 1rem;
        padding-left: 1.2rem;
      }

      .theme-selector {
        position: relative;
      }

      .theme-button {
        align-items: center;
        background: none;
        border-radius: 6px;
        border: 1px solid var(--color-border);
        color: var(--color-text);
        cursor: pointer;
        display: flex;
        font-family: var(--font-family);
        font-size: 0.875rem;
        gap: 6px;
        line-height: 1;
        margin-top: 0;
        padding: 6px 10px;
        transition: background 0.15s ease;
      }

      .theme-button:hover {
        background: rgba(128, 128, 128, 0.1);
      }

      .theme-dropdown {
        display: none;
        position: absolute;
        right: 0;
        top: calc(100% + 6px);
        background: var(--color-bg);
        border: 1px solid var(--color-border);
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
        min-width: 160px;
        padding: 4px;
        z-index: 1001;
      }

      .theme-dropdown.open {
        display: block;
      }

      .theme-option {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 8px 12px;
        background: none;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.875rem;
        font-family: var(--font-family);
        color: var(--color-text);
        text-align: left;
        box-sizing: border-box;
        transition: background 0.1s ease;
      }

      .theme-option:hover {
        background: rgba(128, 128, 128, 0.12);
      }

      .theme-option .icon {
        display: flex;
        align-items: center;
        flex-shrink: 0;
      }

      .theme-option .option-label {
        flex: 1;
      }

      .theme-option .check {
        display: flex;
        align-items: center;
        flex-shrink: 0;
        visibility: hidden;
      }

      .theme-option .check.visible {
        visibility: visible;
      }
    `,
  ];

  @property({ attribute: false }) user: User | null = null;
  @property({ type: String }) theme: ThemeMode = 'auto';
  @state() private _dropdownOpen = false;

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('click', this._onDocumentClick);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('click', this._onDocumentClick);
  }

  private _onDocumentClick = (e: MouseEvent) => {
    if (this._dropdownOpen) {
      const path = e.composedPath();
      const selector = this.shadowRoot?.querySelector('.theme-selector');
      if (selector && !path.includes(selector)) {
        this._dropdownOpen = false;
      }
    }
  };

  private _toggleDropdown() {
    this._dropdownOpen = !this._dropdownOpen;
  }

  private _selectTheme(mode: ThemeMode) {
    this._dropdownOpen = false;
    this.dispatchEvent(
      new CustomEvent('theme-changed', {
        detail: { theme: mode },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private get _currentTheme(): { icon: unknown; label: string } {
    switch (this.theme) {
      case 'dark': return { icon: darkModeIcon, label: 'Dark' };
      case 'light': return { icon: lightModeIcon, label: 'Light' };
      default: return { icon: autoModeIcon, label: 'System' };
    }
  }

  private get _themeOptions(): Array<{ mode: ThemeMode; label: string; icon: unknown }> {
    return [
      { mode: 'light', label: 'Light', icon: lightModeIcon },
      { mode: 'dark', label: 'Dark', icon: darkModeIcon },
      { mode: 'auto', label: 'System', icon: autoModeIcon },
    ];
  }

  private async _handleSignOut() {
    await signOut();
    navigate('/');
  }

  override render() {
    if (!this.user) return html``;

    return html`
      <div class="article">
        <h1>Profile</h1>
        <p>Welcome, ${this.user.email}</p>

        <h2>Settings</h2>
        <div class="setting-row">
          <span class="label">Theme</span>
          <div class="theme-selector">
            <button
              class="theme-button"
              @click=${() => this._toggleDropdown()}
              aria-label="Theme: ${this.theme}"
              aria-haspopup="listbox"
              aria-expanded=${this._dropdownOpen}
            >${this._currentTheme.icon}<span>${this._currentTheme.label}</span></button>
            <div class="theme-dropdown ${this._dropdownOpen ? 'open' : ''}" role="listbox">
              ${this._themeOptions.map(
                (opt) => html`
                  <button
                    class="theme-option"
                    role="option"
                    aria-selected=${opt.mode === this.theme}
                    @click=${() => this._selectTheme(opt.mode)}
                  >
                    <span class="icon">${opt.icon}</span>
                    <span class="option-label">${opt.label}</span>
                    <span class="check ${opt.mode === this.theme ? 'visible' : ''}">${checkIcon}</span>
                  </button>
                `,
              )}
            </div>
          </div>
        </div>

        <p>&nbsp;</p>
        <button class="secondary" @click=${this._handleSignOut}>Sign Out</button>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-profile': PageProfile;
  }
}
