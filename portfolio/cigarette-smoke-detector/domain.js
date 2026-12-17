(function (root, factory) {
  const domain = factory();
  if (typeof module === 'object' && module.exports) module.exports = domain;
  else root.ReplayDomain = domain;
})(globalThis, function () {
  const samples = [14, 15, 13, 17, 18, 22, 37, 49, 62, 75, 89, 83, 81, 68, 62, 54, 41, 39, 24, 18, 22, 35, 63, 73, 66, 55, 40, 32, 21, 19, 15];

  function analyze(values, position, threshold) {
    const window = values.slice(0, position + 1);
    const events = [];
    let active = false;
    let peak = null;
    let alertSamples = 0;
    for (const [second, value] of window.entries()) {
      peak = peak === null ? value : Math.max(peak, value);
      const next = value >= threshold;
      if (next) alertSamples++;
      if (next !== active) events.push({ second, active: next, value });
      active = next;
    }
    return { current: window.at(-1), peak, alertSamples, active, events };
  }

  return { samples, analyze };
});
