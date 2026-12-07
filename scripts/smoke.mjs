import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { withBrowser } from './render-visuals.mjs';
import { isCoronationOfferOpen } from '../src/data/promotions.js';
import { featuredReviewers } from '../src/data/reviews.js';

assert.equal(isCoronationOfferOpen(Date.parse('2027-04-01T23:59:59+01:00')), true);
assert.equal(isCoronationOfferOpen(Date.parse('2027-04-02T00:00:00+01:00')), false);

const screenshots = process.env.SMOKE_SCREENSHOTS;
if (screenshots) await mkdir(screenshots, { recursive: true });

function workflow({ send, evaluate, events, base }) {
  const until = async (expression, label) => {
    let lastError;
    for (let index = 0; index < 140; index++) {
      try { if (await evaluate(expression)) return; }
      catch (error) { lastError = error; }
      await wait(120);
    }
    const state = await evaluate('({ path: location.href, text: document.body?.innerText.slice(0, 220) })').catch(() => null);
    throw new Error(`${label} timed out. ${lastError ?? ''}\n${JSON.stringify(state)}\n${JSON.stringify(events.filter(event => event.method === 'Runtime.exceptionThrown').slice(-4))}`);
  };
  const open = async (path, condition = 'Boolean(document.querySelector("main h1"))') => {
    await send('Page.navigate', { url: `${base}${path}` });
    await until(`location.pathname === ${JSON.stringify(path.split(/[?#]/)[0])} && (${condition})`, `Page ${path}`);
  };
  const capture = async (name) => {
    if (!screenshots) return;
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(screenshots, `${name}.png`), Buffer.from(data, 'base64'));
  };
  const noOverflow = async () => assert(await evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), 'Horizontal layout overflow');
  const noErrors = () => {
    const errors = events.filter(event => event.method === 'Runtime.exceptionThrown' || (event.method === 'Runtime.consoleAPICalled' && event.params.type === 'error'));
    assert.deepEqual(errors.map(event => event.params.exceptionDetails?.exception?.description ?? event.params.args?.map(argument => argument.value ?? argument.description)), []);
  };
  return { until, open, capture, noOverflow, noErrors };
}

await withBrowser(async browser => {
  const { send, evaluate } = browser;
  const { until, open, capture, noOverflow, noErrors } = workflow(browser);
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await open('/');
  await until('Boolean(document.querySelector(".story__canvas.is-ready canvas"))', 'Interactive WebGL');
  assert.equal(await evaluate('document.querySelectorAll(".story-chapter").length'), 6);
  await noOverflow();
  await capture('home-desktop');
  await evaluate('document.getElementById("chapter-4").scrollIntoView()');
  await until('parseFloat(document.querySelector(".story__hud").style.getPropertyValue("--progress")) > 0.55', 'Interior scroll progress');
  await wait(1500);
  await capture('home-interior');
  await evaluate('document.getElementById("chapter-6").scrollIntoView()');
  await until('document.querySelector(".story__hud span").textContent.startsWith("06")', 'Final chapter');
  await evaluate('window.scrollBy(0, innerHeight * 0.28)');
  await until(`(() => { const rect = document.querySelector('#chapter-6 h2').getBoundingClientRect(); return rect.top >= 0 && rect.bottom <= innerHeight; })()`, 'Final headline remains visible during the hold');
  await capture('home-final');
  await evaluate(`window.scrollTo(0, scrollY + document.querySelector('.story').getBoundingClientRect().bottom - innerHeight * .5)`);
  await until(`(() => { const edge = document.querySelector('.story').getBoundingClientRect().bottom; return edge > 0 && edge < innerHeight && document.querySelector('.story__stage').getBoundingClientRect().bottom <= edge + 1; })()`, '3D stage does not overlap later content');
  await capture('home-handoff');
  await evaluate('window.scrollTo(0, 0)');
  await until('document.querySelector(".story__hud span").textContent.startsWith("01")', 'Reverse scroll');

  await open('/properties');
  const change = (name, value) => evaluate(`(() => { const field = [...document.querySelectorAll('.filters label')].find(node => node.textContent.startsWith(${JSON.stringify(name)})).querySelector('select'); field.value = ${JSON.stringify(value)}; field.dispatchEvent(new Event('change', { bubbles: true })); })()`);
  await until('document.querySelectorAll(".property-card").length === 9', 'Full portfolio');
  await evaluate(`document.querySelector('.type-filters button:nth-child(4)').click()`);
  await until('document.querySelectorAll(".property-card").length === 2 && location.search.includes("Farmland")', 'Quick category filter');
  await evaluate(`document.querySelector('.type-filters button').click()`);
  await until('document.querySelectorAll(".property-card").length === 9', 'Quick category reset');
  await change('Location', 'Epe, Lagos State');
  await until('document.querySelectorAll(".property-card").length === 2', 'Location filter');
  await change('Property type', 'Premium Estate');
  await change('Availability', 'Available');
  await change('Price range', 'under-5m');
  await until('Boolean(document.querySelector(".empty-state"))', 'Combined filter and empty state');
  await evaluate('document.querySelector(".empty-state button").click()');
  await until('document.querySelectorAll(".property-card").length === 9', 'Reset filters');
  await capture('properties-desktop');
  await evaluate(`(() => { const sort = document.querySelector('.results-bar select'); sort.value = 'price-desc'; sort.dispatchEvent(new Event('change', { bubbles: true })); })()`);
  await until(`document.querySelector('.property-card h3').textContent.includes('24 Acres')`, 'Price sorting');
  await evaluate(`document.querySelector('.filters button').click()`);
  await until(`document.querySelector('.property-card h3').textContent.includes('Oluyole')`, 'Featured ordering');
  await evaluate('document.querySelector(".property-card__image").click()');
  await until('location.pathname === "/properties/oluyole-elites-city" && Boolean(document.querySelector(".gallery__controls"))', 'Property details');
  await evaluate(`document.querySelector('[aria-label="Next image"]').click()`);
  await until('document.querySelector(".gallery__main figcaption").textContent.includes("2 / 3")', 'Gallery movement');
  assert.match(await evaluate(`decodeURIComponent(document.querySelector('.listing-summary a[href*="wa.me"]').href)`), /Oluyole Elites City/);
  await evaluate(`document.querySelector('.listing-summary a[href*="mode=inspection"]').click()`);
  await until('document.querySelector("select[name=property]")?.value === "oluyole-elites-city"', 'Booking enquiry deep link');
  assert.equal(await evaluate('document.querySelector(".enquiry-form").checkValidity()'), false);
  const request = await evaluate(`(() => {
    const form = document.querySelector('.enquiry-form');
    form.elements.name.value = 'Smoke Test';
    form.elements.phone.value = 'invalid-phone';
    form.elements.email.value = 'smoke@example.com';
    form.elements.date.value = '2000-01-01';
    const rejectsInvalid = !form.elements.phone.checkValidity() && !form.elements.date.checkValidity();
    form.elements.phone.value = '+234 801 234 5678';
    form.elements.date.value = form.elements.date.min;
    const valid = form.checkValidity();
    form.requestSubmit();
    return { rejectsInvalid, valid };
  })()`);
  assert.deepEqual(request, { rejectsInvalid: true, valid: true });
  await until('Boolean(document.querySelector(".handoff a"))', 'Inspection handoff');
  const inspectionWhatsApp = await evaluate('document.querySelector(".handoff a").href');
  assert.match(inspectionWhatsApp, /^https:\/\/wa\.me\/447564832492\?text=/);
  assert.match(decodeURIComponent(inspectionWhatsApp), /Oluyole Elites City/);
  assert.match(await evaluate('document.querySelector(".handoff a[href^=mailto]").href'), /^mailto:chilinvestmentltd@gmail\.com/);
  assert.match(await evaluate(`document.querySelector('.handoff__draft p').textContent`), /Oluyole Elites City/);
  assert.equal(await evaluate(`document.querySelector('#enquiry-privacy a').getAttribute('href')`), '/privacy-policy#information');
  const contactPhones = await evaluate(`Array.from(document.querySelectorAll('.contact-channels a[href^="tel:"]'), link => [link.getAttribute('href'), link.innerText.trim().replace(/\\s+/g, ' ')])`);
  assert.deepEqual(contactPhones.map(([href]) => href), ['tel:+447564832492', 'tel:+2349011918904', 'tel:+2348156309666', 'tel:+2348064702277', 'tel:+2349054777770']);
  assert.deepEqual(contactPhones.slice(0, 2).map(([, text]) => text), [
    'Channel 1 — UK +447564832492 Faster response',
    'Channel 2 — Nigeria +2349011918904',
  ]);
  assert.match(await evaluate(`document.querySelector('.contact-channels a[href*="wa.me"]').href`), /^https:\/\/wa\.me\/447564832492\?text=/);
  const credit = await evaluate(`(() => { const link = document.querySelector('.footer__bottom a[target="_blank"]'); return [link.parentElement.textContent, link.getAttribute('href'), link.target, link.rel]; })()`);
  assert.deepEqual(credit, ['Built & Powered by CHILL TECH LTD', 'https://chilltechltd.com', '_blank', 'noopener noreferrer']);
  assert.equal(await evaluate(`document.querySelectorAll('.offices a[href*="google.com/maps"]').length`), 2);
  assert.equal(await evaluate(`document.querySelectorAll('.office-map').length`), 0);
  await evaluate(`document.querySelector('.footer__policies a').click()`);
  await until(`location.pathname === '/privacy-policy' && document.querySelector('main h1')?.textContent === 'Privacy Policy'`, 'Footer privacy navigation');
  assert.match(await evaluate('document.title'), /^Privacy Policy/);
  await capture('privacy-desktop');

  await open('/news#alakufo-coronation-offer');
  await until(`document.querySelector('.farmland-offer time')?.dateTime === '2027-04-01'`, 'Promotion deadline');
  const offer = await evaluate(`document.querySelector('.farmland-offer').textContent`);
  assert.match(offer, /Buy 2 acres of farmland\. Get 1 acre free/);
  assert.match(offer, /6,000,000/);
  assert.match(offer, /Alakufo of Akufo/);
  assert.equal(await evaluate(`document.querySelector('.news-partner a').getAttribute('href')`), 'https://chilltechltd.com');
  if (isCoronationOfferOpen()) {
    await evaluate(`document.querySelector('.farmland-offer a[href*="interest="]').click()`);
    await until(`document.querySelector('.enquiry-panel h2')?.textContent === 'Ask about the farmland offer'`, 'Promotion enquiry');
  }

  await open('/reviews');
  const reviewIds = await evaluate(`Array.from(document.querySelectorAll('.reviews-list .client-review'), review => review.id)`);
  assert.deepEqual(reviewIds, featuredReviewers.map(review => review.id));
  assert.equal(await evaluate(`document.querySelector('#write-review a').getAttribute('href')`), '/contact#enquiry');
  assert.equal(await evaluate(`document.querySelector('#main-navigation a[href="/reviews"]')`), null);
  await evaluate(`document.querySelector('.chat-launcher').click()`);
  await until(`Boolean(document.querySelector('.chat-suggestions button'))`, 'Chat launcher');
  await evaluate(`document.querySelector('#chat-input').focus()`);
  await send('Input.insertText', { text: 'hllo 👋' });
  await evaluate(`document.querySelector('.chat-panel form').requestSubmit()`);
  await until(`document.querySelector('.chat-message:last-child p')?.textContent.startsWith('Hi there!')`, 'Misspelled greeting');
  await evaluate(`document.querySelector('.chat-suggestions button').click()`);
  await until(`document.querySelector('.chat-log a')?.textContent === 'Request an inspection'`, 'Chat FAQ and inspection link');
  await evaluate(`document.querySelector('#chat-input').focus()`);
  await send('Input.insertText', { text: 'Tell me about the moon.' });
  await evaluate(`document.querySelector('.chat-panel form').requestSubmit()`);
  await until(`document.querySelector('.chat-message:last-child a')?.getAttribute('href') === '/contact#enquiry'`, 'Chat contact fallback');
  assert.equal(await evaluate(`performance.getEntriesByType('resource').filter(entry => entry.name.startsWith(location.origin + '/api/')).length`), 0);
  await evaluate(`document.querySelector('#chat-input').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
  await until(`document.querySelector('.chat-launcher').getAttribute('aria-expanded') === 'false'`, 'Keyboard chat closure');

  for (const [path, phrase] of [['/about', 'Grounded in land'], ['/investments', 'Invest with intention'], ['/projects', 'From a plan'], ['/projects/porch-estate', 'Porch Estate'], ['/terms-of-use', 'Terms of Use'], ['/missing-route', 'couldn’t find']]) {
    await open(path);
    assert.match(await evaluate('document.querySelector("main h1").textContent'), new RegExp(phrase));
  }
  noErrors();
  console.log('Passed desktop WebGL, routes, filters, gallery, inspection form and contact links.');
});

await withBrowser(async browser => {
  const { send, evaluate, base } = browser;
  const { until, open, capture, noOverflow, noErrors } = workflow(browser);
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await open('/');
  await until('document.querySelector(".story__still img")?.naturalWidth > 0', 'Reduced-motion poster');
  assert.equal(await evaluate('document.querySelectorAll("canvas").length'), 0);
  for (const image of await evaluate('[...new Set([...document.querySelectorAll(".story__still img")].map(image => image.src))]')) {
    const response = await fetch(image);
    assert.equal(response.headers.get('content-type'), 'image/webp');
  }
  await noOverflow();
  await capture('home-mobile');
  await evaluate('document.getElementById("menu-toggle").click()');
  assert.equal(await evaluate('document.getElementById("menu-toggle").getAttribute("aria-expanded")'), 'true');
  assert.equal(await evaluate(`document.querySelectorAll('#main-navigation > a').length`), 5);
  await capture('mobile-menu');
  await evaluate(`document.querySelector('#main-navigation a[href="/properties"]').click()`);
  await until('location.pathname === "/properties" && Boolean(document.querySelector(".filters"))', 'Mobile navigation');
  await noOverflow();
  await open('/contact?mode=inspection#enquiry');
  await noOverflow();
  await capture('contact-mobile');
  await open('/privacy-policy#your-rights');
  await until('document.title.startsWith("Privacy Policy") && scrollY > 0', 'Mobile privacy deep link');
  await noOverflow();
  await evaluate('window.scrollTo(0, 0)');
  await capture('privacy-mobile');
  await open('/news');
  await noOverflow();
  await evaluate(`document.querySelector('.farmland-offer').scrollIntoView()`);
  await capture('news-mobile');
  await open('/reviews#write-review');
  await noOverflow();
  await capture('reviews-mobile');
  await send('Emulation.setEmulatedMedia', { features: [] });
  await open('/');
  await until('Boolean(document.querySelector(".story--stills"))', 'No-WebGL fallback');
  await evaluate(`document.querySelectorAll('.story__rooms button')[3].click()`);
  await until(`document.querySelector('#chapter-4 img').src.endsWith('/bath.webp')`, 'Interior still controls');
  for (const path of ['/robots.txt', '/sitemap.xml', '/visuals/opening.webp']) assert.equal((await fetch(`${base}${path}`)).status, 200);
  noErrors();
  console.log('Passed mobile layout, mobile menu, reduced-motion fallback and public assets.');
}, { webgl: false });
