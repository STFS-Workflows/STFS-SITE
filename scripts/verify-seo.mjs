import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4173';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ javaScriptEnabled: false });
  for (const [route, canonical, heading] of [
    ['/', 'https://stfs.pl/', /automatyzacje AI/i]
  ]) {
    const response = await page.goto(base + route);
    assert.equal(response.status(), 200, route);
    assert.equal(await page.locator('h1').count(), 1, `${route}: one H1`);
    assert.match(await page.locator('h1').textContent(), heading);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), canonical);
    assert.ok((await page.title()).length > 0);
    assert.ok((await page.locator('meta[name="description"]').getAttribute('content')).length > 0);
    assert.equal(await page.locator('meta[name="robots"][content*="noindex"]').count(), 0);
  }
  assert.equal(await page.locator('#projectGrid a[href^="/projekt?"]').count(), 2);
  const robots = await page.request.get(base + '/robots.txt');
  assert.match(await robots.text(), /https:\/\/stfs\.pl\/sitemap\.xml/);
  const sitemap = await page.request.get(base + '/sitemap.xml');
  const xml = await sitemap.text();
  assert.match(xml, /<loc>https:\/\/stfs\.pl\/<\/loc>/);
  assert.doesNotMatch(xml, /<loc>https:\/\/stfs\.pl\/projekty<\/loc>/);
  await page.goto(base + '/');
  assert.equal(await page.locator('#uslugi h2').evaluate(node => getComputedStyle(node).opacity), '1', 'Service heading must remain visible without JavaScript');
  assert.equal(await page.locator('#uslugi .service-card').first().evaluate(node => getComputedStyle(node).opacity), '1', 'Service content must remain visible without JavaScript');
  const organization = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());
  assert.equal(organization['@type'], 'Organization');
  assert.equal(organization.address.addressLocality, 'Katowice');
  assert.equal(organization.taxID, '6343077933');
  assert.equal(await page.locator('a[href="#realizacje"]').count() > 0, true);
  assert.equal(await page.locator('#opinie').count(), 1);
  const previews = ['/showcases/jan-borsa/', '/showcases/fitbond/'];
  for (const route of previews) {
    const preview = await page.request.get(base + route);
    assert.equal(preview.status(), 200, route);
    assert.match(preview.headers()['x-robots-tag'] || '', /noindex/i, route);
  }
  for (const asset of [
    '/assets/project-jan-borsa-desktop.jpg',
    '/assets/project-jan-borsa-mobile.jpg',
    '/assets/project-fitbond-desktop.jpg',
    '/assets/project-fitbond-mobile.jpg',
    '/showcases/jan-borsa/jan-borsa.css',
    '/showcases/jan-borsa/images/jan-borsa-hero-440.webp',
    '/showcases/fitbond/fitbond.css',
    '/showcases/fitbond/images/fitbond-logo.png',
    '/showcases/fitbond/images/fitbond-mark.png',
  ]) {
    const assetResponse = await page.request.get(base + asset);
    assert.equal(assetResponse.status(), 200, asset);
  }
  await page.goto(base + '/strony-internetowe.html');
  assert.equal(await page.locator('a[href="/projekt?slug=jan-borsa"]').count(), 1);
  assert.equal(await page.locator('a[href*="dom-przyjec-"]').count(), 0);
  console.log('PASS: no-JS headings and project links, canonicals, sitemap, organization data, showcase noindex and current service example.');
} finally { await browser.close(); }
