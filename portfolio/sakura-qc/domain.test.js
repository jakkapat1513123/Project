const test = require('node:test');
const assert = require('node:assert/strict');
const { record, current, totals } = require('./domain.js');

test('separate cases and preserve previous decisions when correcting one', () => {
  const first = record([], 'BR-2401', 'Investigate');
  const revised = record(first, 'BR-2401', 'Pass');
  assert.equal(current(first, 'BR-2401'), 'Investigate');
  assert.equal(current(revised, 'BR-2401'), 'Pass');
  assert.equal(current(revised, 'BR-2402'), null);
  assert.deepEqual(totals(revised, ['BR-2401', 'BR-2402']), { pending: 1, reviewed: 1 });
});

test('ignore duplicate decisions and reject unknown decisions', () => {
  const history = record([], 'BR-2402', 'Reject');
  assert.equal(record(history, 'BR-2402', 'Reject'), history);
  assert.throws(() => record(history, 'BR-2402', 'Auto-pass'), /Invalid review decision/);
});
