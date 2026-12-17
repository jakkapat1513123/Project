const assert = require('node:assert/strict');
const test = require('node:test');
const inbox = require('./escalation.js');

test('only the selected ticket is marked read', () => {
  const state = inbox.select(inbox.initial(), 'Q-109');
  assert.deepEqual(state.items.filter((ticket) => ticket.read).map((ticket) => ticket.id), ['Q-109']);
});

test('expired unanswered cases notify once, a saved reply prevents escalation', () => {
  let state = inbox.answer(inbox.initial(), 'Q-109', 'Sign-up closes on Friday.');
  state = inbox.advance(inbox.advance(state));
  assert.deepEqual(state.activity.filter((event) => event.kind === 'escalated').map((event) => event.id), ['Q-108']);
  assert.equal(inbox.status(state.items[1]), 'answered');
  assert.deepEqual(inbox.view(state, 'escalated').map((ticket) => ticket.id), ['Q-108']);
});

test('blank replies do not resolve cases and an escalated case can still be answered', () => {
  assert.equal(inbox.answer(inbox.initial(), 'Q-108', ' '), null);
  let state = inbox.answer(inbox.advance(inbox.initial()), 'Q-108', 'We found a spare room.');
  assert.equal(inbox.status(state.items[0]), 'answered');
  state = inbox.advance(state);
  assert.deepEqual(state.activity.filter((event) => event.id === 'Q-108').map((event) => event.kind), ['escalated', 'answered']);
  assert.equal(inbox.initial().activity.length, 0);
});
