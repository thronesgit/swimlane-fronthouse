# Refactor plan

Goal: a code base that people can extend, with the same behavior. Do one step at a time, and keep the tests green.

## Step 1: modules, same behavior

Use Vite and TypeScript. Move the code as it is.

```
src/
  state/      types.ts, seed.ts, migrations.ts, store.ts (act, undo, redo, save)
  model/      flow.ts (cards, lines, rules), pods.ts (hours, shares), schedule.ts, catalog.ts
  view/       board, layout, cards, pods, lines
  input/      pointer.ts, keyboard.ts, selection.ts
  dialogs/    request, form, pod, card, group, help
  config/     work types, pod hours
  styles/
```

Move the rules from `tests/invariants.js` into `model/` as real checks. Remove the derived fields `_`, `_x` and `_y` from the saved state.

## Step 2: unit tests

`schedule.ts` and `pods.ts` are pure functions. Test weekends, due dates on a weekend, parallel steps, shares, and pods with no people.

## Step 3: select the view layer

The app draws the full board again after each change. This works for about a hundred tasks. React, Svelte or Solid can replace `view/`. Keep the model free of framework code.

## Step 4: server

- **Data:** groups, cards, pods, pod_shares, work_types, requests (with a copy of the steps), people, users, roles.
- **Order:** use a sortable key for each item, not an array position, because two people can move items at the same time.
- **Live changes:** one room for each workspace.
- **Rules:** the server must check the same rules as the interface.
- **First login:** offer to import the board from the browser.

## Step 5: delivery adapters

One internal payload, and one adapter for each tool. Start with one tool.
