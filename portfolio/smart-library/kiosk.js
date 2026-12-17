(function () {
  'use strict';

  const app = globalThis.SmartLibrary;
  const el = (id) => document.getElementById(id);
  const key = 'smart-library-kiosk-1';
  const date = new Intl.DateTimeFormat('en', { dateStyle: 'medium' });
  let selected = 'PE';
  let loans = {};
  try { loans = app.restore(localStorage.getItem(key)); } catch { /* storage can be unavailable */ }

  function save() {
    try { localStorage.setItem(key, JSON.stringify(loans)); } catch { /* kiosk still works in memory */ }
  }

  function renderCatalogue() {
    const list = app.catalogue(loans, el('query').value, el('filter').value === 'available');
    el('catalogue-rows').innerHTML = list.map((item) => `
      <tr class="${item.id === selected ? 'selected' : ''}">
        <td><button class="pick" data-pick="${item.id}" aria-pressed="${item.id === selected}">${item.title}</button><small>${item.subject}</small></td>
        <td>${item.call}</td><td class="state">${loans[item.id] ? 'On loan' : 'On shelf'}</td>
      </tr>`).join('') || '<tr><td colspan="3">No matching titles.</td></tr>';
  }

  function renderRecord() {
    const item = app.findRecord(selected);
    const due = loans[selected];
    el('record').innerHTML = `
      <span class="bookmark">CALL NO. ${item.call}</span>
      <small>${item.subject} / SAMPLE TITLE</small>
      <h2>${item.title}</h2>
      <p>${item.blurb}</p>
      <p class="status">${due ? 'On loan · Due ' + date.format(due) : 'Available on the shelf'}</p>
      <button class="action" id="checkout" ${due ? 'disabled' : ''}>Check out this title</button>`;
  }

  function renderLedger() {
    const active = app.titles.filter(({ id }) => loans[id]);
    el('stats').textContent = `${active.length} on loan / ${app.titles.length} titles`;
    el('loans').innerHTML = active.map(({ id, title }) => `
      <article class="loan"><strong>${title}</strong><p>Due ${date.format(loans[id])}</p>
      <button class="action secondary" data-return="${id}">Return book</button></article>`).join('') || '<p>No active loans.</p>';
  }

  function render() {
    renderCatalogue();
    renderRecord();
    renderLedger();
  }

  el('query').addEventListener('input', renderCatalogue);
  el('filter').addEventListener('change', renderCatalogue);
  el('catalogue-rows').addEventListener('click', (event) => {
    const target = event.target.closest('[data-pick]');
    if (!target) return;
    selected = target.dataset.pick;
    render();
    el('catalogue-rows').querySelector(`[data-pick="${selected}"]`)?.focus();
  });
  el('record').addEventListener('click', (event) => {
    if (event.target.id !== 'checkout') return;
    const next = app.checkout(loans, selected, new Date());
    if (!next) return;
    loans = next;
    save();
    render();
    el('result').textContent = `${app.findRecord(selected).title} checked out. Due ${date.format(loans[selected])}.`;
    el('loans').querySelector(`[data-return="${selected}"]`)?.focus();
  });
  el('loans').addEventListener('click', (event) => {
    const id = event.target.closest('[data-return]')?.dataset.return;
    if (!id) return;
    const next = app.checkin(loans, id);
    if (!next) return;
    loans = next;
    selected = id;
    save();
    render();
    el('result').textContent = `${app.findRecord(id).title} returned and available again.`;
    el('checkout').focus();
  });

  render();
})();
