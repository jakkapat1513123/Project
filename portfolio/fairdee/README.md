# FairDee · Club Question Desk

Track incoming questions and flag unanswered requests after their deadlines.

## Project context

The original case competition project addressed student questions that went unanswered past their deadline.

## Run locally

Download **index.html** and open it in a modern browser, or run `python -m http.server 8000` in this folder and open http://localhost:8000. The page has no package dependencies. Changes are stored in this browser’s local storage. Use the same browser and address to resume.

## Workflow

1. Create a question with an officer and response deadline. Use a past date to simulate an overdue request.
2. Check deadlines to record one local reminder per overdue unanswered question. No emails or messages are sent.
3. Select an item and record an answer. Answered items stay visible for follow-up and do not trigger more reminders.

## Try these checks

- Create an overdue question, then scan twice. The second scan should add zero reminders.
- Answer before scanning; the answered question should not generate a reminder.

## Implementation

The domain function validates actions against a copy of the current records. The interface saves the new state only after validation succeeds. Search matches the values stored in each record. The browser register supports individual demonstrations, with no shared server or authentication.
