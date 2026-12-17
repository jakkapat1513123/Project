# Sakura QC · review workstation

An interactive, browser-based reconstruction of the team's side-mirror bracket inspection workflow. The illustrated camera view, detector scores, parts, and production identifiers are all sample data. This application does not run YOLO, contact Sakura AI, or connect to factory equipment.

## Run locally
Open `index.html` with its sibling CSS and JavaScript files. No build, internet connection, or dependencies are required. Alternatively, run `python -m http.server 8000` from the portfolio directory and open `http://localhost:8000/sakura-qc/`.

## Try the review workflow
1. Pick BR-2402 and compare the annotated view with the overlay hidden.
2. Confirm a human disposition such as Reject. The queue count and case-specific history change; the trace still shows CNC-01.
3. Choose Investigate on the same case. Its latest state changes, but the previous decision remains in history. Selecting another case reveals an independent history.

Session decisions reset when the page reloads. Tests: `node --test domain.test.js` (Node.js 18+). They exercise independent cases, correction history, counts, and invalid dispositions.
