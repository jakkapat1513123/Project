(function () {
  'use strict';

  const app = globalThis.FairDeeInbox;
  const el = (id) => document.getElementById(id);
  const badge = (state) => `<span class="badge ${state}">${app.labels[state]}</span>`;
  let state = app.initial();
  let filter = 'all';
  let selected = 'Q-108';

  function renderQueue() {
    const groups = ['escalated', 'open', 'answered'];
    const filtered = app.view(state, filter);
    el('summary').textContent = `${filtered.length} shown · ${state.items.filter((ticket) => !ticket.read).length} unread`;
    el('queue').innerHTML = groups.map((key) => {
      const tickets = filtered.filter((ticket) => app.status(ticket) === key);
      return tickets.length ? `<section class="group"><h2>${app.labels[key]} · ${tickets.length}</h2>
        ${tickets.map((ticket) => `
          <button class="ticket" data-ticket="${ticket.id}" data-unread="${!ticket.read}" aria-pressed="${ticket.id === selected}">
            <small>${ticket.id} · Due ${app.time(ticket.due)}${ticket.read ? '' : ' · Unread'}</small>
            <strong>${ticket.title}</strong><small>${ticket.owner}</small>
          </button>`).join('')}</section>` : '';
    }).join('') || '<p class="subtle">Nothing in this view.</p>';
    for (const button of el('views').querySelectorAll('[data-view]')) {
      button.setAttribute('aria-pressed', String(button.dataset.view === filter));
    }
  }

  function renderThread() {
    const ticket = state.items.find((item) => item.id === selected);
    if (!ticket) {
      el('thread').innerHTML = '<h2>Select a question</h2><p class="subtle">Choose a question from the inbox to view its thread.</p>';
      return;
    }
    const current = app.status(ticket);
    el('thread').innerHTML = `
      <div class="thread-meta">${badge(current)} <span>${ticket.id} / ${ticket.owner}</span></div>
      <h2>${ticket.title}</h2>
      <p class="subtle">Response deadline: ${app.time(ticket.due)}</p>
      <div class="messages">
        <article class="message"><h3>Club member <span>${app.time(ticket.created)}</span></h3><p>${ticket.body}</p></article>
        ${ticket.reply ? `<article class="message reply"><h3>Committee reply <span>${app.time(ticket.reply.at)}</span></h3><p id="reply-text"></p></article>` : ''}
      </div>
      ${!ticket.reply ? '<form class="reply-form" id="reply"><label for="body">Simulated reply</label><textarea id="body" required maxlength="500" placeholder="Write a short reply to resolve this question"></textarea><button type="submit" class="primary">Record demo reply</button></form>' : ''}`;
    if (ticket.reply) el('reply-text').textContent = ticket.reply.body;
  }

  function renderActivity() {
    el('now').textContent = app.time(state.clock);
    el('advance').disabled = state.clock >= 720;
    el('log').innerHTML = state.activity.map((event) => `
      <li><span class="event-meta">${app.time(event.at)} · ${event.id}</span>
      ${event.kind === 'answered' ? 'Reply recorded' : 'Escalated to ' + event.owner}</li>`).join('') || '<li>No activity yet.</li>';
  }

  function render() {
    renderQueue();
    renderThread();
    renderActivity();
  }

  el('views').addEventListener('click', (event) => {
    const view = event.target.closest('[data-view]')?.dataset.view;
    if (!view) return;
    filter = view;
    if (selected && !app.view(state, filter).some((ticket) => ticket.id === selected)) selected = null;
    render();
  });

  el('queue').addEventListener('click', (event) => {
    const ticket = event.target.closest('[data-ticket]')?.dataset.ticket;
    if (!ticket) return;
    selected = ticket;
    state = app.select(state, ticket);
    render();
    el('queue').querySelector(`[data-ticket="${ticket}"]`)?.focus();
  });

  el('thread').addEventListener('submit', (event) => {
    event.preventDefault();
    const next = app.answer(state, selected, el('body').value);
    if (!next) {
      el('status').textContent = 'Enter a reply before recording it.';
      el('body').focus();
      return;
    }
    state = next;
    filter = 'all';
    render();
    el('queue').querySelector(`[data-ticket="${selected}"]`)?.focus();
    el('status').textContent = `${selected} answered. No further escalation will occur.`;
  });

  el('advance').addEventListener('click', () => {
    const old = state.activity.length;
    state = app.advance(state);
    renderQueue();
    const ticket = state.items.find((item) => item.id === selected);
    if (ticket) {
      const tag = el('thread').querySelector('.badge');
      tag.className = 'badge ' + app.status(ticket);
      tag.textContent = app.labels[app.status(ticket)];
    }
    renderActivity();
    if (el('advance').disabled) el('reset').focus();
    el('status').textContent = `${state.activity.length - old} new simulated notifications.`;
  });

  el('reset').addEventListener('click', () => {
    state = app.initial();
    filter = 'all';
    selected = 'Q-108';
    state = app.select(state, selected);
    render();
    el('status').textContent = 'Scenario reset.';
  });

  state = app.select(state, selected);
  render();
})();
