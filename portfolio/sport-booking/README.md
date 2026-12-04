# Sport Booking

Reserve a court, track fees and manage cancellations.

## Project context

The original sports booking application was developed in Java. This browser reconstruction focuses on availability, fees and reservation state.

## Run locally

Download **index.html** and open it in a modern browser, or run `python -m http.server 8000` in this folder and open http://localhost:8000. The page has no package dependencies. Changes are stored in this browser’s local storage. Use the same browser and address to resume.

## Workflow

1. Badminton costs 100 THB/h, football 300 and basketball 150. These are sample rates.
2. Book 1–3 hours between 09:00 and 18:00. Overlapping reservations on the same court are blocked.
3. Confirm payment to mark a reservation paid, or cancel an unpaid booking to release its slot. Payment changes are simulated.

## Try these checks

- Reserve a court for two hours; an overlapping booking should fail.
- Cancel an unpaid reservation and book the released slot.

## Implementation

The domain function validates actions against a copy of the current records. The interface saves the new state only after validation succeeds. Search matches the values stored in each record. The browser register supports individual demonstrations, with no shared server or authentication.
