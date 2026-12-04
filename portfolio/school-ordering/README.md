# School Ordering Website

Build a supply order, review the total and track fulfilment.

## Project context

The original project was an HTML ordering website for my former school. This reconstruction uses a fictional school supply catalogue.

## Run locally

Download **index.html** and open it in a modern browser, or run `python -m http.server 8000` in this folder and open http://localhost:8000. The page has no package dependencies. Changes are stored in this browser’s local storage. Use the same browser and address to resume.

## Workflow

1. Add several supplies. Repeated additions of one product merge into a single cart line.
2. Enter a pickup name and place the order. Checkout snapshots quantities, item names and the total.
3. Select a placed order and mark it collected. The catalogue, prices and orders are demonstration data.

## Try these checks

- Two notebooks and three pencils should total 65 THB.
- An empty cart cannot be checked out; collected orders cannot be collected again.

## Implementation

The domain function validates actions against a copy of the current records. The interface saves the new state only after validation succeeds. Search matches the values stored in each record. The browser register supports individual demonstrations, with no shared server or authentication.
