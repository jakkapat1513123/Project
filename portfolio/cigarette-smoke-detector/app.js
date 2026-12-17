(() => {
  const domain = window.ReplayDomain;
  const samples = domain.samples;
  const byId = id => document.getElementById(id);
  const xAt = index => 45 + index * 575 / (samples.length - 1);
  const yAt = value => 220 - 2 * value;
  let position = 0;
  let timer = null;

  function renderPlot(threshold) {
    const trace = samples.slice(0, position + 1)
      .map((value, index) => `${xAt(index)},${yAt(value)}`).join(' ');
    const thresholdLine = byId('thresholdLine');
    for (const attr of ['y1', 'y2']) thresholdLine.setAttribute(attr, yAt(threshold));
    byId('plot').setAttribute('points', trace);
    byId('fill').setAttribute('points', `${xAt(0)},220 ${trace} ${xAt(position)},220`);
    byId('cursor').setAttribute('cx', xAt(position));
    byId('cursor').setAttribute('cy', yAt(samples[position]));
  }

  function renderTimeline(events) {
    byId('incidents').replaceChildren(...events.map(event => {
      const item = document.createElement('li');
      item.textContent = `${event.second} s · ${event.active ? 'Incident started' : 'Incident cleared'} (${event.value} units)`;
      return item;
    }));
    byId('empty').hidden = events.length > 0;
  }

  function render() {
    const threshold = Number(byId('threshold').value);
    const result = domain.analyze(samples, position, threshold);
    byId('reading').textContent = `${result.current} units`;
    byId('reading').classList.toggle('alarm', result.active);
    byId('state').textContent = result.active ? 'THRESHOLD ALERT' : 'NORMAL';
    byId('state').classList.toggle('alarm', result.active);
    byId('level').value = `${threshold} units`;
    byId('time').value = `${position} s`;
    byId('scrub').value = position;
    byId('analysis').textContent = `Peak ${result.peak} units · ${result.alertSamples} samples at/above threshold`;
    renderPlot(threshold);
    renderTimeline(result.events);
  }

  function pause() {
    clearInterval(timer);
    timer = null;
    byId('play').textContent = 'Play replay';
  }

  function step() {
    position = Math.min(position + 1, samples.length - 1);
    if (position === samples.length - 1) pause();
    render();
  }

  function play() {
    if (position === samples.length - 1) position = 0;
    timer = setInterval(step, Number(byId('speed').value));
    byId('play').textContent = 'Pause replay';
    render();
  }

  byId('scrub').max = samples.length - 1;
  byId('play').addEventListener('click', () => timer === null ? play() : pause());
  byId('advance').addEventListener('click', () => { pause(); step(); });
  byId('reset').addEventListener('click', () => { pause(); position = 0; render(); });
  byId('threshold').addEventListener('input', render);
  byId('scrub').addEventListener('input', () => {
    pause();
    position = Number(byId('scrub').value);
    render();
  });
  byId('speed').addEventListener('change', () => {
    if (timer !== null) { pause(); play(); }
  });
  render();
})();
