import { css, unsafeCSS } from 'lit';

const darkTokenDeclarations = `
    --color-text: #e0e0e0;
    --color-bg: #0f0f0f;
    --color-header-bg: rgba(22, 22, 22, 0.85);
    --color-accent: #f0a030;
    --color-accent-hover: #e0e0e0;
    --color-border: #2a2a2a;
    --color-muted: #777;
    --color-btn-hover-bg: #4a4a4a;
`;

export const designTokens = css`
  :host {
    --color-text: #333;
    --color-bg: #ffffff;
    --color-header-bg: rgba(255, 255, 255, 0.85);
    --color-accent: #dc8100;
    --color-accent-hover: #333;
    --color-border: #e0e0e0;
    --color-muted: #999;
    --color-btn-hover-bg: #333;
    --font-family: 'Roboto', sans-serif;
    --font-family-heading: 'Roboto Condensed', sans-serif;
    --font-size-base: 16px;
    --font-size-body: 20px;
    --font-size-h1: 40px;
    --font-size-h2: 30px;
    --content-max-width: 650px;
    --content-padding: 150px;
    --header-height: 64px;
  }
`;

export const darkThemeTokens = css`
  :host([data-theme='dark']) {
    ${unsafeCSS(darkTokenDeclarations)}
  }

  @media (prefers-color-scheme: dark) {
    :host(:not([data-theme='light'])) {
      ${unsafeCSS(darkTokenDeclarations)}
    }
  }
`;

export const resetStyles = css`
  html, div, span, applet, object, iframe,
  h1, h2, h3, h4, h5, h6, p, blockquote, pre,
  a, abbr, acronym, address, big, cite, code,
  del, dfn, em, img, ins, kbd, q, s, samp,
  small, strike, strong, sub, sup, tt, var,
  b, u, i, center,
  dl, dt, dd, ol, ul, li,
  fieldset, form, label, legend,
  table, caption, tbody, tfoot, thead, tr, th, td,
  article, aside, canvas, details, embed,
  figure, figcaption, footer, header, hgroup,
  menu, nav, output, ruby, section, summary,
  time, mark, audio, video {
    margin: 0;
    padding: 0;
    border: 0;
    font-size: 100%;
    font: inherit;
    vertical-align: baseline;
  }

  article, aside, details, figcaption, figure,
  footer, header, hgroup, menu, nav, section {
    display: block;
  }

  ol, ul {
    list-style: none;
  }

  blockquote, q {
    quotes: none;
  }

  blockquote:before, blockquote:after,
  q:before, q:after {
    content: '';
    content: none;
  }

  table {
    border-collapse: collapse;
    border-spacing: 0;
  }
`;

export const sharedStyles = css`
  :host {
    display: block;
    font: var(--font-size-body) var(--font-family);
    color: var(--color-text);
    line-height: 1;
  }

  .article {
    display: block;
    text-align: left;
    width: var(--content-max-width);
    max-width: 100%;
    margin: 0 auto;
    box-sizing: border-box;
  }

  h1 {
    font-family: var(--font-family-heading);
    font-size: var(--font-size-h1);
    font-weight: 700;
    margin-bottom: 1rem;
  }

  h2 {
    font-family: var(--font-family-heading);
    font-size: var(--font-size-h2);
    font-weight: 700;
    margin-bottom: 1rem;
    margin-top: 1.6rem;
  }

  p {
    font-size: 1rem;
    line-height: 1.15;
    margin-bottom: 0.6rem;
  }

  p.large {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  a {
    color: var(--color-accent);
    text-decoration: none;
  }

  a:hover {
    color: var(--color-accent-hover);
    text-decoration: none;
  }
`;
