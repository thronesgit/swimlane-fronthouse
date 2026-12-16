# Features

## Top bar and sidebar

- Brand, a generic user (no accounts exist), and a cogwheel that opens Configuration.
- The sidebar folds. Its views are Swimlane (the board), Reporting (empty on purpose) and Configuration.
- The views use the address: `#swimlane`, `#reporting`, `#configuration`.

## Canvas

- One large plane that a person moves and zooms. See [Controls](06-controls.md).
- The layout is automatic. Groups are stacked. Inside a group, each card is next to the cards that feed it. People do not move cards by hand.
- The toolbar has: select, hand, undo, redo, zoom out, zoom level (click for 100%), zoom in, Fit, controls help, New group.

## Intake cards

- Small cards that show the source of the work: name, kind (project or task), and the number of requests.
- A click opens the form, so that a manager can add a request by hand.
- The **...** menu changes the name, selects which work types are on the form, and changes the line.

### The form

Fields: work type, name, requester, goal or action needed, and a fixed due date if there is one.

- The form tells the requester what they get and how many working days it takes.
- If the due date is too early, it shows the first possible date. The person can still submit.
- The form does not show hours or steps in detail, because a requester does not need them.

## Request cards

| Place | What the card shows |
|---|---|
| Triage | Name, action, requester, due date, hours since it came in |
| Queue | Position, name, work type, due date, hours |
| Pod | Position, name, hours of work and number of steps, due date, hours |
| Completed | Name, date, total hours from request to completion |

- A small icon shows if it is a project or a task.
- The clock counts **total** hours, day and night. It does not count working hours, because an eight-hour day is different in each team and time zone.
- The position color goes from red (hot) to blue (cold). It shows position only.
- A red due date means that the work must start before it can start.

### Details

A click opens the details: work type, estimate, requester, dates, source, and the workback schedule of a project. From here a person can move, reorder or delete the request. In triage, a person can also change the work type.

**Copy schedule** copies the steps, dates, hours and people as a table for a spreadsheet.

## Pods

See [Pods and capacity](05-pods-and-capacity.md).

## Configuration

- **Work types:** the catalog editor. See [Work types](04-work-types.md).
- **Pod hours:** a policy for the default hours and the target (whole company, each department or each pod), and personal hours. Changes need a Save. See [Pods and capacity](05-pods-and-capacity.md).

## Undo

Undo and redo work for all changes to the board and the catalog, for up to 60 steps. They stop when the page reloads.
