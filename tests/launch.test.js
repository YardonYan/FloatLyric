'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { launchBounds } = require('../electron/launch.js');

const display = { workArea: { x: 0, y: 0, width: 1920, height: 1040 } };

test('launchCenter puts the strip in the middle of the work area', () => {
  const b = launchBounds(display, { x: 100, y: 2000, width: 620, height: 84 }, true, 620, 84);
  assert.strictEqual(b.x, Math.round((1920 - 620) / 2));
  assert.strictEqual(b.y, Math.round((1040 - 84) / 2));
});

test('launchCenter keeps the stored size but drops the stored position', () => {
  const b = launchBounds(display, { x: 10, y: 20, width: 400, height: 90 }, true, 620, 84);
  assert.strictEqual(b.width, 400);
  assert.strictEqual(b.height, 90);
  assert.strictEqual(b.x, Math.round((1920 - 400) / 2));
  assert.strictEqual(b.y, Math.round((1040 - 90) / 2));
});

test('launchCenter with no saved bounds uses the default size', () => {
  const b = launchBounds(display, null, true, 620, 84);
  assert.strictEqual(b.width, 620);
  assert.strictEqual(b.height, 84);
  assert.strictEqual(b.x, Math.round((1920 - 620) / 2));
});

test('launchCenter off restores the last position as stored', () => {
  const b = launchBounds(display, { x: 111, y: 222, width: 500, height: 80 }, false, 620, 84);
  assert.deepStrictEqual(b, { x: 111, y: 222, width: 500, height: 80 });
});

test('launchCenter off with no saved bounds falls back to the bottom-centre spot', () => {
  const b = launchBounds(display, null, false, 620, 84);
  assert.strictEqual(b.x, Math.round((1920 - 620) / 2));
  assert.strictEqual(b.y, 1040 - 84 - 96);
});

test('a work area away from the origin is centred relative to itself', () => {
  const shifted = { workArea: { x: 1920, y: 0, width: 1080, height: 1000 } };
  const b = launchBounds(shifted, null, true, 620, 84);
  assert.strictEqual(b.x, 1920 + Math.round((1080 - 620) / 2));
  assert.strictEqual(b.y, Math.round((1000 - 84) / 2));
});
