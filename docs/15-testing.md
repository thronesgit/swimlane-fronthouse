# Testing

```bash
npm install
npx playwright install chromium   # one time
npm test
```

| Test | What it proves |
|---|---|
| Sample board | The first load is valid |
| Drag, undo, redo | Tasks move, and none is lost |
| Controls | Left-drag selects. Space or Ctrl moves the canvas |
| Pod hours | The formula, the overload line, the policy with its draft, Save, warning and undo, personal hours, and version 8 and 9 boards |
| Project form | Lead time, the copy of the steps, the red due date, and safe text |
| Work type editor | Checks, publish, and old requests keep their steps |
| Connections | The last input of a card cannot be removed |
| Random edits | 60 random changes, with a check of all rules after each one |
| Old boards | Boards from versions 4 to 7 still open |
| Reset | The reset page works |

`tests/invariants.js` has the rules. Use `check(state)` after each new kind of change.

**Not covered:** touch and pinch, screen readers, Safari and Firefox, very large boards.
