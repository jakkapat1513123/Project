const test = require('node:test');
const assert = require('node:assert/strict');
const { analyze, samples } = require('./domain.js');

test('exact threshold counts as an incident, next lower reading clears it', () => {
  const r = analyze([10, 60, 62, 59], 3, 60);
  assert.deepEqual(r.events, [{ second: 1, active: true, value: 60 }, { second: 3, active: false, value: 59 }]);
  assert.equal(r.alertSamples, 2);
  assert.equal(r.peak, 62);
});

test('scrub truncates events, threshold recomputes the trace', () => {
  assert.equal(analyze(samples, 10, 60).active, true);
  assert.equal(analyze(samples, 0, 60).events.length, 0);
  assert.equal(analyze(samples, 30, 95).alertSamples, 0);
  assert.equal(analyze(samples, 30, 60).events.length, 4);
});
