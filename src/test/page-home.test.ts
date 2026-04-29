import { fixture, html, expect } from '@open-wc/testing';
import '../components/page-home.js';
import type { PageHome } from '../components/page-home.js';

describe('page-home', () => {
  let el: PageHome;

  beforeEach(async () => {
    el = await fixture<PageHome>(html`<page-home></page-home>`);
  });

  it('is defined as a custom element', () => {
    expect(customElements.get('page-home')).to.exist;
  });

  it('renders a shadow root', () => {
    expect(el.shadowRoot).to.exist;
  });

  it('renders the main heading', () => {
    const h1 = el.shadowRoot!.querySelector('h1');
    expect(h1).to.exist;
    expect(h1!.textContent).to.include('Watermelon');
  });

  it('contains a descriptive paragraph', () => {
    const paragraphs = el.shadowRoot!.querySelectorAll('p');
    expect(paragraphs.length).to.be.greaterThan(0);
  });

  it('wraps content in an .article container', () => {
    const article = el.shadowRoot!.querySelector('.article');
    expect(article).to.exist;
  });
});
