# SwimlaneFronthouse

A work intake and delegation board. Requests enter through forms, wait in triage, go into a queue that a person sorts from hot to cold, and then go to pods of people.

**Live demo:** https://thronesgit.github.io/swimlane-fronthouse/
**Reset the demo:** https://thronesgit.github.io/swimlane-fronthouse/reset

![The board](docs/images/board.png)

## Status

Interactive prototype, version 8, frozen on 2026-12-15. All people, tasks and hours are samples. There is no server: each browser keeps its own board in `localStorage`.

## Run it

It is one HTML file with no build step. Open `index.html`, or:

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # first time: npx playwright install chromium
```

To use a Chrome that is already installed: `CHROME_PATH=/path/to/chrome npm test`.

## Files

| Path | What it is |
|---|---|
| `index.html` | The full app: HTML, CSS and JavaScript |
| `reset.html` | Deletes the board in this browser and loads the sample again |
| `CLAUDE.md` | Instructions for Claude Code |
| `docs/` | Product, design and technical documentation. Start with [docs/README.md](docs/README.md) |
| `tests/` | Playwright tests and the rules that the data must obey |
| `archive/` | The eight published versions, stored as text so that they cannot run on the live site |

## Continue in Claude Code

Open this folder and paste the first prompt from [docs/00-start-here.md](docs/00-start-here.md).
