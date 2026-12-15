import test from 'node:test';
import assert from 'node:assert/strict';
import { detectBug } from '../lib/Utils/anchor-guard.js';

test('accepts an ordinary text message', () => {
  const result = detectBug({ conversation: 'Habari PRINCE' });
  assert.equal(result.flagged, false);
  assert.deepEqual(result.reasons, []);
});

test('flags text that exceeds configured size limit', () => {
  const result = detectBug(
    { conversation: 'x'.repeat(20) },
    { maxText: 10 }
  );
  assert.equal(result.flagged, true);
  assert.ok(result.reasons.some(reason => reason.includes('string length')));
});

test('flags excessive invisible-character runs', () => {
  const result = detectBug(
    { conversation: '\u200b'.repeat(8) },
    { maxInvisibleRun: 4 }
  );
  assert.equal(result.flagged, true);
  assert.ok(result.reasons.some(reason => reason.includes('invisible-char run')));
});

test('flags invalid native-flow button JSON', () => {
  const result = detectBug({
    nativeFlowMessage: {
      buttons: [{ buttonParamsJson: '{not-json' }]
    }
  });
  assert.equal(result.flagged, true);
  assert.ok(result.reasons.includes('buttonParamsJson invalid'));
});

test('flags circular message structures without throwing', () => {
  const circular = {};
  circular.self = circular;
  const result = detectBug(circular);
  assert.equal(result.flagged, true);
  assert.ok(result.reasons.includes('circular structure'));
});
