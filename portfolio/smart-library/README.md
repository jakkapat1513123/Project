# Smart Library Circulation

Manage a sample catalogue, loans, due dates and return history.

## Project context

The original hackathon contribution included wiring, ESP32 programming and simulation in Wokwi.

## Run locally

Download **index.html** and open it in a modern browser, or run `python -m http.server 8000` in this folder and open http://localhost:8000. The page has no package dependencies. Changes are stored in this browser’s local storage. Use the same browser and address to resume.

## Workflow

1. The original hackathon contribution involved ESP32 wiring, programming and Wokwi testing. This browser reconstruction explores the circulation workflow separately.
2. Choose a copy, enter a sample member alias and set a loan period (1–30 days). Each copy can have one active loan.
3. Renew once or return a copy. Returns retain the alias, return date and prior due date in the history column.

## Try these checks

- Borrow B-01 twice; the second checkout should be rejected.
- Renew once, return, and verify that the copy is available again.

## Implementation

The domain function validates actions against a copy of the current records. The interface saves the new state only after validation succeeds. Search matches the values stored in each record. The browser register supports individual demonstrations, with no shared server or authentication.
