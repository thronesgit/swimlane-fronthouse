# Data model

The app saves one JSON object in `localStorage`, under the key `intake-board-1`. The key name is old and must stay, because boards exist under it. Two more keys keep small preferences: `swimlane-side` (sidebar) and `swimlane-hint` (first hint).

A full example is in [data/sample-state.json](data/sample-state.json).

## State, version 8

```ts
type State = {
  v: 8;
  id: number;               // the next free number for ids
  cfg: { hpp: number;       // hours per person each week, default 38.5
         util: number };    // company target utilization in percent, default 80
  groups: Group[];
  shared: SharedPod[];
};

type Group = {
  id: string; name: string;
  c: number;                // color index, 0 to 5
  types: WorkType[];        // the catalog of this group
  cards: Card[];
};

type Card = {
  id: string; name: string;
  k: 0 | 1 | 2 | 3 | 4;     // Intake, Triage, Queue, Pods, Completed
  to?: string;              // id of the card in the next stage; absent on Completed
  kind?: 'p' | 't';         // Intake only: project form or task form
  off?: string[];           // Intake only: work types that are NOT on this form
  l?: Request[];            // Triage, Queue, Completed
  pods?: (OwnedPod | PodRef)[]; // Pods only
};

type OwnedPod = { id: string; name: string; ppl: string[]; hours?: number; util?: number; l: Request[] };
type PodRef   = { id: string; ref: string };  // points to a SharedPod

type SharedPod = {
  id: string; name: string; ppl: string[]; hours?: number; util?: number;
  shares: Record<string, number>;  // group id to percent; the total is 100
  l: Request[];                    // one true order for all groups
};

type WorkType = {
  id: string; k: 'p' | 't'; n: string; desc: string;
  live: boolean;                   // on the forms, or a draft
  steps?: Step[];                  // projects
  h?: number; d?: number;          // tasks: hours and working days
};

type Step = { n: string; h: number; d: number; w: boolean }; // w: starts with the previous step

type Request = {
  id: number; name: string; act: string; who: string;
  at: number;                      // time it came in, in milliseconds
  due: string;                     // 'YYYY-MM-DD' or ''
  src: string;                     // id of the form
  dep: string;                     // id of the group that it came from
  type: string; kind: 'p' | 't'; tn: string; // work type id, kind, and its name on that day
  steps?: Step[];                  // projects: a copy of the steps
  h?: number; d?: number;          // tasks
  est?: number;                    // tasks: an estimate that a person changed
  in?: number;                     // time it entered a pod
  use?: string;                    // shared pods only: the group whose share it uses
  end?: number;                    // time it was completed
};
```

The array order is the order on the screen.

**Derived fields:** groups can also hold `_`, `_x` and `_y`. These are layout values. They are saved by accident and calculated again on each draw. Do not read them from a saved board. Remove them in the refactor.

## Migrations

They run one after the other when the page loads.

| From | What it does |
|---|---|
| 1, 2, 3 | `conv()` loads the sample and keeps the tasks that a person typed. Version 3 boards keep all tasks |
| 4 | `up()` adds group colors and a shared section, which version 5 had |
| 5 | `up6()` removes the shared section. Pods become owned, or shared with percentages |
| 6 | Adds company hours and utilization, and removes the old default of 30 h per person |
| 7 | Adds catalogs and form kinds, gives each request its steps, and removes the sample groups IT and Client services |

`share()`, `join()` and `split()` exist only for old boards.

If the saved state cannot be read, the app loads the sample.
