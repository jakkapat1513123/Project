const { test } = require('node:test');
const assert = require('node:assert/strict');
const { reserve, change, receipt } = require('./booking');
const choice = { date: '2027-01-01', court: 0, start: 9, duration: 2 };

test('calculates the reservation fee and allows an adjacent slot', () => {
  const { row } = reserve([], choice);
  assert.equal(row.amount, 200);
  assert.ok(reserve([row], { ...choice, start: 11 }).row);
});

test('blocks overlap but permits a separate court or day', () => {
  const { row } = reserve([], choice);
  assert.ok(reserve([row], { ...choice, start: 10 }).error);
  assert.ok(reserve([row], { ...choice, court: 1 }).row);
  assert.ok(reserve([row], { ...choice, date: '2027-01-02' }).row);
});

test('rejects slot past closing', () => {
  assert.match(reserve([], { ...choice, start: 17 }).error, /18:00/);
});

test('releases cancelled reservations and limits receipt to paid bookings', () => {
  const { row } = reserve([], choice);
  assert.equal(receipt(row), null);
  const cancelled = change([row], row.id, 'Cancelled');
  assert.ok(reserve(cancelled, choice).row);
  const [paid] = change([row], row.id, 'Paid');
  assert.match(receipt(paid), /200 THB/);
  assert.equal(change([paid], row.id, 'Cancelled')[0].state, 'Paid');
  assert.equal(row.state, 'Reserved');
});
