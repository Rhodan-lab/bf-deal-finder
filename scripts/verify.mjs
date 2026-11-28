// Exercise the shipped finder and validate the unchanged kit hand-in path.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { deals, compareGroups } from '../app/data.js';
import { dealScore, filterDeals } from '../app/finder.js';
import { openBrowser, root } from './browser.mjs';

const base = { query: '', category: '', store: '', minimum: 0, sort: 'best' };
assert(deals.length >= 40 && deals.length <= 80);
assert.equal(new Set(deals.map((d) => d.id)).size, deals.length);
const ledger = JSON.parse(readFileSync(join(root, 'research/candidates.json'), 'utf8'));
const selected = ledger.candidates.filter((c) => c.shortlisted);
assert.equal(selected.length, deals.length);
assert(ledger.candidateCount >= 60 && ledger.candidateCount <= 100);
for (const deal of deals) {
  assert(deal.price > 0 && deal.was > deal.price, deal.id);
  assert.equal(deal.percent, Math.round((1 - deal.price / deal.was) * 100), deal.id);
  assert(/^2026-11-28T\d\d:\d\d:\d\dZ$/.test(deal.checked), deal.id);
  assert.equal(new URL(deal.url).protocol, 'https:');
  assert.equal(new URL(deal.sourceUrl).protocol, 'https:');
  assert(deal.title && deal.category && deal.source && deal.evidence && Number.isFinite(dealScore(deal)), deal.id);
  const source = selected.find((c) => c.finalDealId === deal.id);
  assert(source && source.price === deal.price && source.was === deal.was && source.url === deal.url, `Evidence mismatch: ${deal.id}`);
}
for (const group of compareGroups) {
  const entries = group.ids.map((id) => deals.find((d) => d.id === id));
  assert(entries.length >= 2 && entries.length <= 3 && entries.every(Boolean));
  assert.equal(new Set(entries.map((d) => d.store)).size, entries.length);
  assert(entries.every((d) => d.title === group.title));
}
const byScore = filterDeals(deals, base);
assert(byScore.every((deal, index) => !index || dealScore(byScore[index - 1]) >= dealScore(deal)));
const byPrice = filterDeals(deals, { ...base, sort: 'price' });
assert(byPrice.every((deal, index) => !index || byPrice[index - 1].price <= deal.price));
const byTime = filterDeals(deals, { ...base, sort: 'newest' });
assert(byTime.every((deal, index) => !index || Date.parse(byTime[index - 1].checked) >= Date.parse(deal.checked)));

const browser = await openBrowser();
try {
  await browser.goto('#/');
  assert.equal(await browser.evaluate("document.querySelectorAll('.deal-card').length"), deals.length);
  await browser.evaluate("document.querySelector('.hero-link').click(); document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('#board').scrollIntoView();");
  assert(await browser.evaluate('scrollY > 0'), 'Browse board jump failed');
  assert.equal(await browser.evaluate('location.hash'), '#/');
  await browser.evaluate("const input = document.querySelector('#search'); input.value = 'AirPods'; input.dispatchEvent(new Event('input'));");
  assert.equal(Number(await browser.evaluate("document.querySelector('#result-count').textContent")), 3);
  await browser.evaluate("document.querySelector('#search').value = ''; document.querySelector('#store').value = 'Best Buy'; document.querySelector('#minimum').value = '35'; document.querySelector('#sort').value = 'price'; document.querySelector('#store').dispatchEvent(new Event('change'));");
  const expected = filterDeals(deals, { ...base, store: 'Best Buy', minimum: 35, sort: 'price' });
  assert.equal(Number(await browser.evaluate("document.querySelector('#result-count').textContent")), expected.length);
  assert.equal(await browser.evaluate("document.querySelector('.deal-card h3').textContent"), expected[0].title);
  await browser.evaluate("document.querySelector('#search').value = 'not-a-product-7201'; document.querySelector('#search').dispatchEvent(new Event('input'));");
  assert.equal(await browser.evaluate("!!document.querySelector('.empty-state')"), true);
  for (const [width, height] of [[1280, 950], [768, 1024], [390, 844]]) {
    await browser.goto('#/?category=Audio&sort=best', width, height);
    assert.equal(await browser.evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `Overflow at ${width}`);
    assert.equal(Number(await browser.evaluate("document.querySelector('#result-count').textContent")), deals.filter((d) => d.category === 'Audio').length);
    if (width === 390) assert(await browser.evaluate("[...document.querySelectorAll('#search,select,.store-link')].every(e => e.getBoundingClientRect().height >= 44)"), 'Small phone touch control');
    await browser.goto('#/compare', width, height);
    assert.equal(await browser.evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `Compare overflow at ${width}`);
    assert.equal(await browser.evaluate("document.querySelectorAll('.compare-offer').length"), 2);
    assert.equal(await browser.evaluate("document.querySelector('.compare-winner .compare-price').textContent"), '$149.00');
  }
  assert.deepEqual(browser.errors, []);
  assert.deepEqual(browser.failures, []);
  assert(browser.requests.every((url) => url.startsWith(browser.origin + '/') || url.startsWith('data:')));
} finally {
  await browser.close();
}

mkdirSync(join(root, '.qa'), { recursive: true });
const outputs = ['run-a', 'run-b'].map((name) => join(root, '.qa', name));
for (const output of outputs) {
  rmSync(output, { recursive: true, force: true });
  execFileSync(process.execPath, ['main.ts'], { cwd: root, env: { ...process.env, MAKEFUN_OUTPUT_DIR: output } });
}
const [one, two] = outputs.map((output) => readFileSync(join(output, 'dossier.json')));
assert(one.equals(two), 'Two hand-in runs produced different dossier bytes');
const dossier = JSON.parse(one);
const totals = dossier.text.split('\n').find((line) => line.startsWith('Totals:'));
const counts = (key) => Object.fromEntries([...new Set(deals.map((d) => d[key]))].sort().map((value) => [value, deals.filter((d) => d[key] === value).length]));
const report = { dealCount: deals.length, candidateCount: ledger.candidateCount, byStore: counts('store'), byCategory: counts('category'), byVerdict: counts('verdict'), totals, consoleErrors: 0, externalRuntimeRequests: 0, deterministicDossier: true, viewportChecks: ['1280×950', '768×1024', '390×844'] };
writeFileSync(join(root, 'research/verification.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
