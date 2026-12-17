# Study Goods — School Ordering Website

A desktop/mobile storefront reconstruction of an HTML ordering project for a former school. It illustrates catalogue browsing, stock checks, bag updates and pickup management. The catalogue is fictional; this demo does not accept money, customer data, or delivery addresses.

Open `index.html` directly or serve the directory with `python3 -m http.server 8000`. No bundler or external services are required. Refreshing clears the demonstration session.

1. Select a merchandise collection or browse the featured shelf.
2. Add two notebooks and three pencils. Open **Bag** to check the **65 THB** subtotal.
3. Place the demo order, then mark the pickup as collected.

`catalog.js` owns prices, quote validation, and stock deductions; `app.js` handles the storefront and dialog. Run `node --test catalog.test.js` to check the business rules.
