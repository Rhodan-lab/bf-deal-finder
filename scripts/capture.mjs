// Real, repeatable Chrome renders. No cropping, resizing, or image post-processing.
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { openBrowser, root } from './browser.mjs';

const shots = JSON.parse(await readFile(join(root, 'shots.json'), 'utf8'));
const browser = await openBrowser();
try {
  for (const shot of shots) {
    const { width, height } = shot.viewport;
    assert(Math.max(width, height) <= 1280 && Math.min(width, height) >= 360);
    await browser.goto(shot.path, width, height);
    assert.equal(await browser.evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `${shot.file}: horizontal overflow`);
    const screenshot = await browser.screenshot();
    assert(screenshot.length <= 262144, `${shot.file} exceeds 256 KiB`);
    await writeFile(join(root, 'screenshots', shot.file), screenshot);
    console.log(`${shot.file}: ${width} × ${height}, ${screenshot.length} bytes`);
  }
  await browser.goto(shots[0].path, shots[0].viewport.width, shots[0].viewport.height);
  const repeated = await browser.screenshot();
  assert(repeated.equals(await readFile(join(root, 'screenshots', shots[0].file))), 'Repeat cover render changed');
  assert.deepEqual(browser.errors, [], 'Chrome console errors');
  assert.deepEqual(browser.failures, [], 'Failed page requests');
  assert(browser.requests.every((url) => url.startsWith(browser.origin + '/') || url.startsWith('data:')), 'External runtime request');
  console.log('Repeat cover is byte-identical. No console errors, failed requests, or external runtime requests.');
} finally {
  await browser.close();
}
