import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Reads a workspace file as UTF-8 text.
 * @param {string} relativePath Path relative to project root.
 * @return {string} File contents.
 */
function readProjectFile(relativePath) {
  return fs.readFileSync(path.join(ROOT_DIR, relativePath), 'utf8');
}

test('Phase 1: index.html exists and includes required libraries and 6 sections', () => {
  const html = readProjectFile('index.html');
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /Instrument\+Serif/);
  assert.match(html, /Space\+Grotesk/);
  assert.match(html, /Inter/);
  assert.match(html, /lenis/i);
  assert.match(html, /gsap/i);
  assert.match(html, /ScrollTrigger/i);
  assert.match(html, /three/i);
  assert.match(html, /styles\.css/);
  assert.match(html, /app\.js/);

  const requiredIds = [
    'preloader',
    'hero',
    'wipe-transition',
    'kinetic-section',
    'carousel-section',
    'metrics-section',
    'contact',
    'project-modal',
  ];
  for (const id of requiredIds) {
    assert.ok(html.includes(`id="${id}"`), `Missing section/element #${id}`);
  }
});

test('Phase 1: styles.css enforces overflow-x: clip and avoids overflow: hidden on pin ancestors', () => {
  const css = readProjectFile('styles.css');
  assert.match(css, /overflow-x:\s*clip/);
  assert.doesNotMatch(css, /(?:html|body|main)\s*\{[^}]*overflow(?:-x|-y)?:\s*hidden/i);
  assert.match(css, /#0a0a0c/i);
  assert.match(css, /#f4f3ef/i);
  assert.match(css, /#ff5e1a/i);
  assert.match(css, /#b794f4/i);
  assert.match(css, /tabular-nums/);
  assert.match(css, /perspective:\s*1200px/);
  assert.match(css, /\.modal-form\[hidden\]\s*\{[^}]*display:\s*none/);
  assert.match(css, /\.modal-confirmation\[hidden\]\s*\{[^}]*display:\s*none/);
});

test('Phase 1: app.js exports preloader formatting and shader refraction helpers', async () => {
  const mod = await import('../app.js');
  assert.equal(mod.formatPreloaderPercent(0), '00%');
  assert.equal(mod.formatPreloaderPercent(7.4), '07%');
  assert.equal(mod.formatPreloaderPercent(100), '100%');
  assert.equal(mod.formatPreloaderPercent(120), '100%');

  const topRight = mod.computeRefractionTarget(0.8, 0.2);
  assert.ok(topRight.x > 0 && topRight.x <= 1);
  assert.ok(topRight.y > 0 && topRight.y <= 1);

  const bottomLeft = mod.computeRefractionTarget(0.2, 0.8);
  assert.ok(bottomLeft.x < 0 && bottomLeft.x >= -1);
  assert.ok(bottomLeft.y < 0 && bottomLeft.y >= -1);
});

test('Phase 2: inline media width, SVG stroke offset, and 3D carousel arc math', async () => {
  const mod = await import('../app.js');

  assert.equal(mod.computeInlineMediaTargetWidth(1440), 480);
  assert.ok(mod.computeInlineMediaTargetWidth(640) <= 480);
  assert.equal(mod.computeStrokeDashOffset(1000, 0), 1000);
  assert.equal(mod.computeStrokeDashOffset(1000, 1), 0);

  const activeFirst = mod.computeCarouselCardTransform(0, 0, 5, 1280);
  const nextCard = mod.computeCarouselCardTransform(1, 0, 5, 1280);
  assert.equal(activeFirst.x, 0);
  assert.ok(activeFirst.z > nextCard.z);
  assert.equal(activeFirst.rotateY, 0);
  assert.ok(nextCard.rotateY < 0);
  assert.ok(nextCard.x > 0);
  assert.equal(activeFirst.opacity, 1);

  assert.equal(mod.formatCarouselProgress(0, 5), '01 / 05');
  assert.equal(mod.formatCarouselProgress(0.5, 5), '03 / 05');
  assert.equal(mod.formatCarouselProgress(1, 5), '05 / 05');
});

test('Phase 3: metric formatting, 40+ wave bars, and modal brief validation', async () => {
  const mod = await import('../app.js');

  assert.equal(mod.formatMetricValue(4.8, 1, '$', 'B'), '$4.8B');
  assert.equal(mod.formatMetricValue(98.6, 1, '', '%'), '98.6%');
  assert.equal(mod.formatMetricValue(142, 0, '', ''), '142');

  const startBar = mod.computeWaveBarScale(0, 48, 0);
  const endBar = mod.computeWaveBarScale(24, 48, 1);
  assert.ok(startBar >= 0.08 && startBar <= 1);
  assert.ok(endBar > startBar && endBar <= 1);

  const invalid = mod.validateProjectBrief({name: '', email: 'bad', brief: 'hi'});
  assert.equal(invalid.valid, false);
  assert.ok(invalid.error.length > 0);

  const valid = mod.validateProjectBrief({
    name: 'Elena Rostova',
    email: 'elena@institution.org',
    brief: '64m civic pavilion in Milan targeting 2027 completion.',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.error, '');
});
