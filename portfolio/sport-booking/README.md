# Courtline

A browser-based reconstruction of the Java/Swing sports facility booking project. It presents a date-based scheduler, fee estimates, and a separate reservation ledger. The original application is not hosted here; this demo does not charge money or contact real facilities.

Open `index.html` directly. The demo runs as local scripts and uses in-memory state that resets on reload.

- Pick a day, select a court cell and reserve a two-hour block. The timetable marks occupied hours.
- Attempt an overlapping reservation on the same court and date, then cancel the unpaid original from the ledger to release the block.
- Rebook, simulate payment and view the receipt. Switch days to inspect independent availability.

Run `node --test booking.test.js` for price, boundary, overlap and lifecycle checks. `booking.js` owns the booking rules; `app.js` wires the timetable, ledger and receipt UI.
