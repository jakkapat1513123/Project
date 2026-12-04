# Sakura QC

Review simulated defect cases and trace an inspection to a production line.

## Project context

The original project used YOLO detections and Sakura AI analysis for expert review of automotive parts.

## Run locally

Download **index.html** and open it in a modern browser, or run `python -m http.server 8000` in this folder and open http://localhost:8000. The page has no package dependencies. Changes are stored in this browser’s local storage. Use the same browser and address to resume.

## Workflow

1. The original project used YOLO and Sakura AI on side-mirror brackets. This reconstruction uses labelled fixtures; it does not call a model.
2. Select a case and record evidence for Pass, Reject or Reinspect. A reinspection can be reviewed again.
3. For a rejected part, record the corrective action against its lot, line and machine. Filter the register by line or lot to trace related cases.

## Try these checks

- Reject QC-101 with an evidence note, then record a corrective action.
- A final pass cannot be changed with a second review.

## Implementation

The domain function validates actions against a copy of the current records. The interface saves the new state only after validation succeeds. Search matches the values stored in each record. The browser register supports individual demonstrations, with no shared server or authentication.
