(function (root, factory) {
  const domain = factory();
  if (typeof module === 'object' && module.exports) module.exports = domain;
  else root.InspectionDomain = domain;
})(globalThis, function () {
  const choices = ['Pass', 'Reject', 'Investigate'];

  function record(history, caseId, choice) {
    if (!caseId || !choices.includes(choice)) throw new Error('Invalid review decision');
    if (current(history, caseId) === choice) return history;
    return [...history, { caseId, choice, revision: history.length + 1 }];
  }

  function current(history, caseId) {
    for (let i = history.length - 1; i >= 0; i--) {
      if (history[i].caseId === caseId) return history[i].choice;
    }
    return null;
  }

  function totals(history, caseIds) {
    const reviewed = caseIds.filter(caseId => current(history, caseId) !== null).length;
    return { pending: caseIds.length - reviewed, reviewed };
  }

  return { record, current, totals };
});
