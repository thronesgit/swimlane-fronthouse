# Start here

## Where the project is

- **What exists:** one interactive page, `index.html`. It has the board, two kinds of intake form, work types with workback schedules, pods with hours, shared pods, and a configuration view.
- **What does not exist:** a server, accounts, roles, live sharing between people, and a connection to any project tool.
- **Version:** 10, from 2026-12-16. Version 8 was frozen on 2026-12-15, and an exact copy is in `archive/v8-frozen-2026-12-15.html.txt`.
- **Handoff:** read [21 Handoff](21-handoff.md) for the full context of the move to Claude Code.

## First prompt for Claude Code

> Read CLAUDE.md, docs/21-handoff.md, docs/01-vision.md, docs/02-product-model.md, docs/08-architecture.md and docs/11-open-questions.md. Then run `npm install` and `npm test`. Tell me in short sentences what the product does, if the tests pass, and which open question blocks the next step. Do not change code yet.

## Second prompt, when you are ready to build

> Use docs/16-refactor-plan.md. Do step 1 only: split index.html into modules with no change in behavior. Keep all tests green, and show me the board before and after.

## Read in this order

1. [Vision](01-vision.md): why it exists.
2. [Product model](02-product-model.md): the rules that make it work.
3. [Decisions](10-decisions.md): why it is this way. This prevents old discussions from starting again.
4. [Open questions](11-open-questions.md): what to decide next.
