# Signal Lab · sensor replay

A training oscilloscope for exploring thresholds on a synthetic replay. No hardware or network is connected, units are normalized, and the page is not a safety monitor.

## Run locally
Open `index.html` with its sibling CSS and JavaScript files. No build, dependencies, or internet needed. Alternatively run `python -m http.server 8000` from the portfolio directory, then visit `http://localhost:8000/cigarette-smoke-detector/`.

## Try the replay
1. Select 1×, 2×, or 4× and start the replay.
2. At threshold 60, seek to 10 s to review the first active incident. Peak and samples above threshold describe only the portion played so far.
3. Raise the threshold to 95. The event history recomputes from the same trace and no incident remains.
4. Reset to seek back to 0 s without changing the threshold.

Tests: `node --test domain.test.js` (Node.js 18+), covering inclusive threshold, clearing, independent seek position, peak, and recomputation.
