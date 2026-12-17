(() => {
  const cases = [
    {
      id: 'BR-2401', defect: 'Edge burr', confidence: 94,
      line: 'Line 3', machine: 'CNC-03', tool: 'T-04', lot: 'B-07',
      region: [87, 72, 39, 43],
      evidence: 'An irregular protrusion appears along the outer rim. Compare this edge against the approved reference.'
    },
    {
      id: 'BR-2402', defect: 'Surface scratch', confidence: 87,
      line: 'Line 1', machine: 'CNC-01', tool: 'T-07', lot: 'B-08',
      region: [217, 151, 67, 30],
      evidence: 'A narrow linear feature crosses the marked surface. Check whether it is a scratch or a reflection.'
    },
    {
      id: 'BR-2403', defect: 'Hole edge anomaly', confidence: 72,
      line: 'Line 3', machine: 'CNC-03', tool: 'T-02', lot: 'B-08',
      region: [284, 81, 43, 43],
      evidence: 'The hole edge may need a dimensional check. Choose Investigate if this image is inconclusive.'
    }
  ];
  const domain = window.InspectionDomain;
  const byId = id => document.getElementById(id);
  let selected = 0;
  let overlay = true;
  let history = [];

  function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function renderQueue() {
    const queue = byId('queue');
    queue.replaceChildren(...cases.map((item, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-pressed', index === selected);
      button.append(
        element('b', item.id),
        element('span', domain.current(history, item.id) || item.defect)
      );
      button.addEventListener('click', () => {
        selected = index;
        render();
        queue.children[index].focus();
      });
      return button;
    }));
  }

  function renderEvidence(item) {
    const marker = byId('mark');
    ['x', 'y', 'width', 'height'].forEach((key, i) => marker.setAttribute(key, item.region[i]));
    marker.style.display = overlay ? '' : 'none';
    byId('svgLabel').textContent = overlay ? `${item.defect} · ${item.confidence}% model confidence` : 'Detector overlay hidden';
    const toggle = byId('toggleOverlay');
    toggle.setAttribute('aria-pressed', String(overlay));
    toggle.textContent = overlay ? 'Hide detector overlay' : 'Show detector overlay';
    byId('evidence').textContent = item.evidence;
  }

  function renderTrace(item) {
    const fields = { Lot: item.lot, Line: item.line, Machine: item.machine, Tool: item.tool };
    byId('trace').replaceChildren(...Object.entries(fields).map(([key, value]) => {
      const group = document.createElement('div');
      group.append(element('dt', key), element('dd', value));
      return group;
    }));
    const entries = history.filter(entry => entry.caseId === item.id).reverse();
    byId('history').replaceChildren(...(entries.length
      ? entries.map(entry => element('li', `#${entry.revision} · Human review: ${entry.choice}`))
      : [element('li', 'No recorded decision')]));
  }

  function render() {
    const item = cases[selected];
    const decision = domain.current(history, item.id);
    const counts = domain.totals(history, cases.map(entry => entry.id));

    byId('caseTitle').textContent = item.id;
    byId('state').textContent = decision || 'Awaiting review';
    byId('pending').textContent = counts.pending;
    byId('reviewed').textContent = counts.reviewed;
    byId('log').textContent = decision
      ? `Latest decision for ${item.id}: ${decision}.`
      : 'Select a disposition to update the review history.';

    renderQueue();
    renderEvidence(item);
    renderTrace(item);
  }

  byId('toggleOverlay').addEventListener('click', () => {
    overlay = !overlay;
    renderEvidence(cases[selected]);
  });
  document.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', () => {
      history = domain.record(history, cases[selected].id, button.dataset.choice);
      render();
    });
  });
  render();
})();
