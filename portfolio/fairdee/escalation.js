(function (root) {
  'use strict';

  const sample = [
    { id: 'Q-108', title: 'Can we reserve a practice room?', owner: 'Facilities committee', created: 525, due: 555, body: 'Our rehearsal needs an indoor space. Is there a room available on Friday afternoon?' },
    { id: 'Q-109', title: 'When do volunteer sign-ups close?', owner: 'Events committee', created: 530, due: 585, body: 'I would like to join the welcome desk team. Could you confirm the sign-up deadline?' },
    { id: 'Q-110', title: 'How do I submit reimbursement?', owner: 'Finance committee', created: 535, due: 660, body: 'I paid for poster materials for the club. Which form should I complete?' }
  ];
  const labels = { open: 'Awaiting response', escalated: 'Escalated', answered: 'Answered' };

  function initial() {
    return {
      clock: 540,
      items: sample.map((ticket) => ({ ...ticket, read: false, notification: null, reply: null })),
      activity: []
    };
  }

  function status(ticket) {
    if (ticket.reply) return 'answered';
    return ticket.notification ? 'escalated' : 'open';
  }

  function view(state, filter) {
    return state.items.filter((ticket) => filter === 'all' || status(ticket) === filter);
  }

  function select(state, id) {
    return { ...state, items: state.items.map((ticket) => ticket.id === id ? { ...ticket, read: true } : ticket) };
  }

  function answer(state, id, text) {
    const body = text.trim();
    if (!body || body.length > 500 || !state.items.some((ticket) => ticket.id === id && !ticket.reply)) return null;
    return {
      ...state,
      items: state.items.map((ticket) => ticket.id === id ? { ...ticket, read: true, reply: { at: state.clock, body } } : ticket),
      activity: [...state.activity, { kind: 'answered', at: state.clock, id }]
    };
  }

  function advance(state) {
    const clock = Math.min(state.clock + 30, 720);
    const activity = [...state.activity];
    const items = state.items.map((ticket) => {
      if (ticket.reply || ticket.notification || ticket.due > clock) return ticket;
      activity.push({ kind: 'escalated', at: clock, id: ticket.id, owner: ticket.owner });
      return { ...ticket, notification: { at: clock } };
    });
    return { clock, items, activity };
  }

  function time(minutes) {
    return [Math.floor(minutes / 60), minutes % 60].map((value) => String(value).padStart(2, '0')).join(':');
  }

  const api = { initial, status, view, select, answer, advance, time, labels };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FairDeeInbox = api;
})(globalThis);
