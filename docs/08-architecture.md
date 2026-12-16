# Architecture

## Overview

`index.html` holds everything: styles, markup and one script in a block scope. It has no framework and no build step. The only external resource is the Figtree font from Google Fonts. If the font does not load, the system font is used.

```
saved state (S) ──> draw() ──> HTML of the full board ──> layout() ──> positions and lines
      ^                                                                    │
      └────────────── act(change, message) <── drag, click, form ──────────┘
```

- `S` is the only source of truth.
- `draw()` makes the HTML of the full board again after each change, then animates the tasks from their old places.
- `layout()` measures the cards, sets positions, and draws the lines in an SVG.
- `act()` saves a copy for undo, makes the change, draws, saves, and shows a message.

## Map of the script

| Area | Main names |
|---|---|
| Sample data and stages | `seed`, `TK`, `ST`, `DEF`, `W`, `G` |
| Find things | `lists`, `find`, `card`, `ins`, `nexts`, `heir`, `all`, `refs`, `mine` |
| Work types | `catalog`, `pre`, `snap` (copies a type into a request) |
| Dates | `lay`, `plan`, `addW`, `back`, `noon`, `work` |
| Hours | `rate` (default hours and target of a pod), `full`, `avail`, `mineH` (personal hours), `setBy` (changes the policy), `est`, `sum` |
| Make cards | `mk`, `letter`, `nid` |
| Shared pods | `tidy` (repairs shares, or makes a pod owned again), `equal` |
| Migrations | `conv`, `up`, `up6`, and the `S.v==6`, `S.v==7`, `S.v==8` and `S.v==9` blocks |
| Change state | `act`, `undo`, `redo`, `move`, `take`, `send`, `del`, `reroute` |
| Draw | `draw`, `html`, `podHtml`, `list`, `tk`, `rank`, `geo`, `layout`, `curve` |
| View | `apply`, `zoom`, `home`, `fit` |
| Pointer and keys | `grab`, `place`, `drop`, `boxSel`, `linkTo`, `near` |
| Dialogs | `show`, `task`, `fill`, `podDlg`, `edit`, `add`, `grp`, `help` |
| Configuration | `cfg`, `form1` (editor), `peek` (preview), `draft`, `bad` (checks before publish) |
| Pod hours tab | `hoursTab` (HTML), `hsync` (updates the results in place), `hd` (the draft), `putHd` (puts the draft into `S`), `sim` and `view` (calculate with the draft), `loss` (the warning), `dirty` |
| Views | `route`, `side` |

## Details that are easy to break

- **Zoom.** The canvas uses a CSS transform with `Z`, `px` and `py`. Screen distances must be divided by `Z`.
- **Drag.** The layout does not change during a drag. The source stays in its place at 35% opacity, and a thin bar shows the target. An earlier version moved cards during the drag, and targets moved away from the pointer.
- **Shared pods in `lists()`.** For a section of a shared pod, `l` is a filtered copy. To remove a task use `take()`, and to add one use `move()`. Do not change that array directly.
- **Own places in a shared pod.** `move()` puts the tasks of a group only into the positions that the group already has.
- **Touch.** The canvas has `touch-action: none`. The code handles one-finger moves, pinch, and hold.
- **Focus.** `draw()` gives the focus back to the element with the same id. Keep ids stable.
- **The draft of Pod hours.** `hd` holds only the fields that a person changed. `sim()` replaces `S` with a copy for a short time, calculates, and puts the true `S` back. Code inside `sim()` must not save or draw.
- **Typing in Pod hours.** `hsync()` changes only the results. If it made the full tab again, the Tab key and clicks would lose their target.
- **Text from people** always goes through `esc()`.
- **Dates** use noon local time, so that a change to summer time does not move a day.
