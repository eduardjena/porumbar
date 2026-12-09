import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_SIDE, PHOTO_KINDS, fitSize, photoUrl } from '../web/src/app/core/photos.ts';
import { KINDS, MAX_SIDE as SERVER_MAX_SIDE } from '../src/photos.js';

/* Micșorarea pozelor în telefon (web/src/app/core/photos.ts): latura lungă cel mult 1600 px, niciodată mărită. */

test('fitSize: latura lungă ajunge la 1600, proporțiile rămân', () => {
  assert.deepEqual(fitSize(5184, 3456), { width: 1600, height: 1067 });
  assert.deepEqual(fitSize(3000, 4000), { width: 1200, height: 1600 });
  assert.deepEqual(fitSize(800, 600), { width: 800, height: 600 }); // mică: rămâne cum e
  assert.deepEqual(fitSize(10000, 3), { width: 1600, height: 1 });
});

test('telefonul și serverul vorbesc despre aceleași poze', () => {
  assert.deepEqual(PHOTO_KINDS, KINDS);
  assert.ok(MAX_SIDE <= SERVER_MAX_SIDE);
  assert.equal(photoUrl(7, { kind: 'eye', version: 'abc' }), '/api/pigeons/7/photos/eye?v=abc');
});
