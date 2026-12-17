(function () {
  const courts = [
    { name: 'Badminton', unit: 'Court A', rate: 100 },
    { name: 'Football', unit: 'Pitch A', rate: 300 },
    { name: 'Basketball', unit: 'Court B', rate: 150 }
  ];
  const hours = Array.from({ length: 9 }, (_, index) => 9 + index);
  const formatTime = hour => String(hour).padStart(2, '0') + ':00';

  function overlaps(rows, date, court, start, end) {
    return rows.some(row => row.date === date && row.court === court &&
      row.state !== 'Cancelled' && start < row.end && end > row.start);
  }

  function reserve(rows, { date, court, start, duration }) {
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isInteger(court) || !courts[court] || !hours.includes(start) ||
        !Number.isInteger(duration) || duration < 1 || duration > 3) {
      return { error: 'Choose a facility, start time and duration.' };
    }
    const end = start + duration;
    if (end > 18) return { error: 'Bookings must end by 18:00.' };
    if (overlaps(rows, date, court, start, end)) return { error: 'That reservation overlaps a booked time.' };
    const id = Math.max(0, ...rows.map(row => row.id)) + 1;
    return { row: { id, date, court, start, end, amount: courts[court].rate * duration, state: 'Reserved' } };
  }

  function change(rows, id, action) {
    if (!['Cancelled', 'Paid'].includes(action)) return rows;
    return rows.map(row => row.id === id && row.state === 'Reserved' ? { ...row, state: action } : row);
  }

  function receipt(row) {
    if (!row || row.state !== 'Paid') return null;
    return [
      'DEMO RECEIPT #' + row.id,
      courts[row.court].name + ' / ' + courts[row.court].unit,
      row.date + ' · ' + formatTime(row.start) + '–' + formatTime(row.end),
      row.amount + ' THB · simulated payment'
    ].join('\n');
  }

  const api = { courts, hours, formatTime, overlaps, reserve, change, receipt };
  if (typeof module !== 'undefined') module.exports = api;
  else window.CourtBooking = api;
}());
