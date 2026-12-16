# Instructions for Claude Code

SwimlaneFronthouse is a work intake and delegation board. Read `docs/00-start-here.md` and `docs/21-handoff.md` first, then the document for the area that you will change.

## Commands

- `npm run dev`: serve on http://localhost:3000
- `npm test`: Playwright tests. Run them before each commit.
- There is no build step. `index.html` is the product, and GitHub Pages serves the `main` branch from the root.

## Rules that must stay true

`tests/invariants.js` checks these. If a change must break one, stop and ask the owner first.

1. Stages are fixed, left to right: Intake, Triage, Queue, Pods, Completed.
2. Each card has exactly one exit, to the next stage, in the same group. Lines can merge. They never split.
3. Each card after Intake has at least one input.
4. Each group has exactly one Completed card.
5. A person can drag any task to any triage, queue or pod. Lines show the usual path. They do not limit people.
6. The shares of a shared pod add up to 100%, and two or more groups use it.
7. No task is lost or copied when a person changes the layout.
8. A request keeps the steps that it had when it came in. Edits to a work type apply to new requests only.
9. Only the active pod hours policy has values. A change to a coarser policy shows a warning, and nothing changes before Save. Personal hours stay.

## Working with the owner

- Write in simple English in the style of ASD-STE100: short sentences, active voice, one idea in each sentence.
- The owner works in quick visual iterations. Build, show the result, then say what changed and what you assumed.
- The owner leads on product and UX. Give your opinion, and disagree when you have a reason.
- Do not add features that the owner parked. See `docs/12-roadmap.md`.
- Text in the interface is short, plain and in sentence case.

## Code notes

- The code is dense, because it was one page in a chat. Refactor with the plan in `docs/16-refactor-plan.md`, with tests first.
- People type names and tasks, so escape all text with `esc()` before it goes into HTML.
- State changes go through `act(fn, message)`. It gives undo, redraw and save.
- If you change the shape of the saved state, add a migration and increase `S.v`. Do not break old boards.
- Coordinates inside the canvas are in world units. Divide screen distances by `Z` (the zoom).
- The app keeps one key in `localStorage`: `intake-board-1`. Never serve an old version from the same site, because it can overwrite the board.

## This repository is public

Do not commit names of real companies, clients or colleagues, real work data, or keys. Private project context is in a separate `private-context` folder that is not in Git.
