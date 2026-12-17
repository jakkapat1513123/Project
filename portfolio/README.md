# Jakkapat Srimek — Software Development Portfolio

Computer Science student at Kasetsart University, Sriracha Campus. This collection covers web applications, Java, computer vision, and embedded prototypes.

## Explore the interactive demos

Download this repository as a ZIP, extract it, and open [`portfolio/project-demos.html`](./project-demos.html) in a browser. The index links to all six demos. You can also [browse the project source](https://github.com/jakkapat1513123/Project/tree/main/portfolio) on GitHub.

Each demo is a **browser reconstruction with sample data**, designed to give reviewers something to try. The demos do not run the original desktop apps, models, or hardware. Payment and sensor workflows are simulations.

| Project | Original work and my contribution | Try in the demo |
| --- | --- | --- |
| [School Ordering Website](./school-ordering/) | Built an HTML ordering website for my former school. | Build an order, check the total, and record collection. |
| [Sport Booking](./sport-booking/) | Contributed to a Java Swing desktop app for booking sports facilities. | Reserve a court and try an overlapping time slot. |
| [Sakura QC](./sakura-qc/) | Built a Python pipeline that flags possible bracket defects with YOLO and sends detections to Sakura AI for analysis. The reviewer makes the final decision. | Examine a flagged case, record a decision, and inspect traceability. |
| [Smart Library](./smart-library/) | Wired the ESP32 prototype, wrote its firmware, and tested it in Wokwi as part of a team. | Browse the catalogue, check out a book, and return it. |
| [FairDee Case Competition](./fairdee/) | Wrote notification logic to alert the responsible committee member when a student question passes its deadline. | Check an overdue question and explore the escalation workflow. |
| [Cigarette Smoke Detector](./cigarette-smoke-detector/) | Contributed to a cigarette smoke detection prototype. | View simulated readings and see how alert states change. |

### Run from a local server (optional)

From the repository root, run `python -m http.server 8000` and open `http://localhost:8000/portfolio/project-demos.html`. No package installation, keys or login are needed.
