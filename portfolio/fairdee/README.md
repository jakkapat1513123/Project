# FairDee: response inbox

A case-competition portfolio demo of routing unanswered student-club questions to a responsible committee role after a deadline. The original personal contribution was notification logic; this browser inbox is a reconstruction. It uses sample messages and never sends notifications externally.

Open [index.html](./index.html) with a browser or run `python -m http.server 8000` in this folder. Keep the CSS and both scripts beside the HTML.

- Select a case to read the conversation. Record a simulated reply to mark it answered.
- Advance the clock. Expired unanswered cases appear in the Escalated view and log once.
- Reset to replay the scenario, or run `node --test escalation.test.js` to verify the workflow logic.
