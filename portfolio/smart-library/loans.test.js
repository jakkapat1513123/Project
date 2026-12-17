const assert = require('node:assert/strict');
const test = require('node:test');
const kiosk = require('./loans.js');

test('catalogue matches search and excludes titles already checked out', () => {
  assert.deepEqual(kiosk.catalogue({}, '005.74', false).map((item) => item.id), ['DB']);
  assert.equal(kiosk.catalogue({ DB: 42 }, 'database', true).length, 0);
});

test('checkout creates a 14-day loan and refuses a second checkout', () => {
  const start = new Date(2027, 0, 1, 12);
  const loans = kiosk.checkout({}, 'PE', start);
  assert.equal(new Date(loans.PE).getDate(), 15);
  assert.equal(kiosk.checkout(loans, 'PE', start), null);
  assert.deepEqual(kiosk.checkin(loans, 'PE'), {});
  assert.equal(kiosk.checkin({}, 'PE'), null);
});

test('stored state only retains valid catalogue keys and dates', () => {
  assert.deepEqual(kiosk.restore('{"DB":5,"PE":"bad","XX":10}'), { DB: 5 });
  assert.deepEqual(kiosk.restore('not json'), {});
});
