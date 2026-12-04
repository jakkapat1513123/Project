# Smoke Signal Monitor

Replay simulated sensor readings and inspect alert transitions.

## Project context

The original project involved a device for detecting cigarette smoke. This version demonstrates signal handling with synthetic data.

## Run locally

Download **index.html** and open it in a modern browser, or run `python -m http.server 8000` in this folder and open http://localhost:8000. The page has no package dependencies. Changes are stored in this browser’s local storage. Use the same browser and address to resume.

## Workflow

1. The original project concerned cigarette smoke. Here the inputs are synthetic ADC counts; they do not identify a substance or measure air safety.
2. Set a high threshold and recovery margin. Above or at the high threshold the monitor enters Alert. It clears only at or below the lower threshold.
3. Replay four samples to inspect the state history, then acknowledge an alert opening. Acknowledgement does not reset the simulated signal.

## Try these checks

- With 500/50, samples 500, 475 and 450 produce Alert, Alert and Normal.
- Acknowledging a normal reading should fail.

## Implementation

The domain function validates actions against a copy of the current records. The interface saves the new state only after validation succeeds. Search matches the values stored in each record. The browser register supports individual demonstrations, with no shared server or authentication.
