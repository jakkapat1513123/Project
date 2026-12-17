(() => {
  const { courts, hours, formatTime, overlaps, reserve, change, receipt } = window.CourtBooking;
  const pick = id => document.getElementById(id);
  const iso = date => [
    date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')
  ].join('-');
  const dateInput = pick('date');
  const courtInput = pick('court');
  const startInput = pick('start');
  const durationInput = pick('duration');
  let bookings = [];

  dateInput.value = iso(new Date());
  courtInput.innerHTML = courts.map((court, index) => '<option value="' + index + '">' + court.name + '</option>').join('');
  startInput.innerHTML = hours.map(hour => '<option value="' + hour + '">' + formatTime(hour) + '</option>').join('');
  pick('time-head').innerHTML = '<tr><th scope="col">Facility</th>' +
    hours.map(hour => '<th scope="col">' + formatTime(hour) + '</th>').join('') + '</tr>';

  function selection() {
    return { date: dateInput.value, court: +courtInput.value, start: +startInput.value, duration: +durationInput.value };
  }

  function setView(name) {
    for (const view of ['schedule', 'history']) {
      pick(view).hidden = view !== name;
      if (view === name) pick(view + '-tab').setAttribute('aria-current', 'page');
      else pick(view + '-tab').removeAttribute('aria-current');
    }
  }

  function renderCalendar() {
    const selected = selection();
    pick('table-date').textContent = 'Court availability · ' + selected.date;
    pick('estimate').textContent = 'Fee: ' + courts[selected.court].rate * selected.duration + ' THB';
    pick('rows').innerHTML = courts.map((court, index) => (
      '<tr><th scope="row">' + court.name + '<small>' + court.unit + ' · ' + court.rate +
      ' THB/hr</small></th>' + hours.map(hour => {
        const busy = overlaps(bookings, selected.date, index, hour, hour + 1);
        const active = index === selected.court && hour >= selected.start && hour < selected.start + selected.duration;
        return '<td><button type="button" class="slot" data-slot="' + hour + '" data-court="' + index +
          '" aria-label="' + court.name + ' ' + formatTime(hour) + (busy ? ' booked' : ' open') +
          '" aria-pressed="' + active + '"' + (busy ? ' disabled' : '') + '>' + (busy ? 'Busy' : 'Open') + '</button></td>';
      }).join('') + '</tr>'
    )).join('');
  }

  function renderLedger() {
    pick('history-count').textContent = bookings.length;
    pick('ledger').innerHTML = bookings.slice().reverse().map(row => {
      const actions = row.state === 'Reserved'
        ? '<button class="plain" data-action="Paid">Simulate payment</button><button class="plain" data-action="Cancelled">Cancel</button>'
        : row.state === 'Paid' ? '<button class="plain" data-action="Receipt">Show receipt</button>' : '—';
      return '<tr data-id="' + row.id + '"><th scope="row">#' + row.id + '</th><td>' +
        courts[row.court].name + '<br><small>' + row.date + '</small></td><td>' +
        formatTime(row.start) + '–' + formatTime(row.end) + '</td><td>' +
        row.amount + ' THB</td><td><span class="pill">' + row.state + '</span></td><td>' + actions + '</td></tr>';
    }).join('') || '<tr><td colspan="6">No reservations yet.</td></tr>';
  }

  function moveDate(delta) {
    const [year, month, day] = dateInput.value.split('-').map(Number);
    dateInput.value = iso(new Date(year, month - 1, day + delta));
    renderCalendar();
  }

  pick('rows').addEventListener('click', event => {
    const target = event.target.closest('[data-slot]');
    if (!target || target.disabled) return;
    courtInput.value = target.dataset.court;
    startInput.value = target.dataset.slot;
    renderCalendar();
    pick('schedule-status').textContent = 'Time selected. Confirm the duration, then reserve.';
  });

  pick('reserve-form').addEventListener('submit', event => {
    event.preventDefault();
    const result = reserve(bookings, selection());
    if (result.error) {
      pick('schedule-status').textContent = result.error;
      return;
    }
    bookings.push(result.row);
    renderCalendar();
    renderLedger();
    pick('schedule-status').textContent = 'Reservation #' + result.row.id + ' saved. Manage it in the ledger.';
  });

  pick('ledger').addEventListener('click', event => {
    const control = event.target.closest('[data-action]');
    if (!control) return;
    const id = +control.closest('tr').dataset.id;
    if (control.dataset.action === 'Receipt') {
      pick('receipt-content').textContent = receipt(bookings.find(row => row.id === id));
      pick('receipt-dialog').showModal();
      return;
    }
    bookings = change(bookings, id, control.dataset.action);
    renderCalendar();
    renderLedger();
    pick('history-status').textContent = control.dataset.action === 'Paid'
      ? 'Payment simulated. No amount charged.'
      : 'Reservation cancelled. The time is available again.';
  });

  [dateInput, courtInput, startInput, durationInput].forEach(input => input.addEventListener('change', renderCalendar));
  pick('schedule-tab').addEventListener('click', () => setView('schedule'));
  pick('history-tab').addEventListener('click', () => setView('history'));
  pick('back').addEventListener('click', () => setView('schedule'));
  pick('previous').addEventListener('click', () => moveDate(-1));
  pick('next').addEventListener('click', () => moveDate(1));
  renderCalendar();
  renderLedger();
})();
