(function (root) {
  'use strict';

  const loanDays = 14;
  const titles = Object.freeze([
    { id: 'PE', title: 'Practical Electronics', subject: 'Hardware', call: '621.38', blurb: 'Reference topics: reading schematics, components, and simple circuits.' },
    { id: 'DB', title: 'Database Design', subject: 'Computing', call: '005.74', blurb: 'Reference topics: relational modelling, keys, and normalization.' },
    { id: 'FE', title: 'Field Notes in Ecology', subject: 'Science', call: '577.02', blurb: 'Reference topics: field observations, habitats, and ecosystem relationships.' },
    { id: 'AG', title: 'A Guide to Algorithms', subject: 'Computing', call: '005.1', blurb: 'Reference topics: problem decomposition, sorting, and search.' },
    { id: 'UA', title: 'The Urban Atlas', subject: 'Design', call: '711.4', blurb: 'Reference topics: streets, urban form, and reading maps.' },
    { id: 'BT', title: 'The Book of Type', subject: 'Design', call: '686.22', blurb: 'Reference topics: letterforms, typesetting, and page structure.' }
  ]);

  function findRecord(id) {
    return titles.find((title) => title.id === id);
  }

  function catalogue(loans, query, availableOnly) {
    const term = query.trim().toLowerCase();
    return titles.filter((item) => {
      const matches = [item.title, item.subject, item.call].join(' ').toLowerCase().includes(term);
      return matches && (!availableOnly || !loans[item.id]);
    });
  }

  function checkout(loans, id, day) {
    if (!findRecord(id) || loans[id]) return null;
    const due = new Date(day);
    due.setDate(due.getDate() + loanDays);
    return { ...loans, [id]: due.getTime() };
  }

  function checkin(loans, id) {
    if (!loans[id]) return null;
    const restored = { ...loans };
    delete restored[id];
    return restored;
  }

  function restore(raw) {
    try {
      const parsed = JSON.parse(raw);
      return Object.fromEntries(titles.filter(({ id }) => Number.isFinite(parsed?.[id]) && Math.abs(parsed[id]) <= 8.64e15).map(({ id }) => [id, parsed[id]]));
    } catch {
      return {};
    }
  }

  const api = { titles, findRecord, catalogue, checkout, checkin, restore };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SmartLibrary = api;
})(globalThis);
