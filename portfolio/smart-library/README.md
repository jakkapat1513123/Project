# Smart Library: circulation kiosk

A standalone reconstruction of the circulation workflow in the Smart Library project. Sample catalogue records are fictional, and checkouts stay in local browser storage. This does not connect to the course's ESP32 prototype or a production database.

Open [index.html](./index.html) with a browser or run a server from this folder with `python -m http.server 8000` and visit `http://localhost:8000/`. Keep the accompanying CSS and JavaScript files in the same directory.

- Search by title, subject, or call number; select a result to inspect its record.
- Check out a book, check its 14-day due date, then return it in the ledger.
- Run `node --test loans.test.js` with Node.js to test search, checkout, return, and stored state.
