const { test } = require('node:test');
const assert = require('node:assert/strict');
const { products, quote, submit } = require('./catalog');
const inventory = Object.fromEntries(products.map(item => [item.id, item.stock]));

test('quotes 2 notebooks and 3 pencils at 65 THB', () => {
  assert.equal(quote({ notebook: 2, pencil: 3 }, inventory).total, 65);
});

test('rejects invalid or unavailable quantities', () => {
  for (const bag of [{ pencil: -1 }, { pencil: 1.5 }, { pencil: 25 }, { missing: 1 }]) {
    assert.ok(quote(bag, inventory).error);
  }
});

test('checkout is immutable, reduces stock and carries a receipt total', () => {
  const receipt = submit({ notebook: 2, pencil: 3 }, inventory, 14);
  assert.deepEqual([receipt.id, receipt.count, receipt.total], [14, 5, 65]);
  assert.equal(receipt.inventory.notebook, 10);
  assert.equal(inventory.notebook, 12);
  assert.ok(submit({}, inventory, 15).error);
});
