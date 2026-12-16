# Design system

The direction is a clean, light dashboard: white cards on a pale blue background, soft grey text, and one bright blue accent. It is always in light mode. This was a direct request.

## Colors

| Use | Value |
|---|---|
| Text | `#1d2129` |
| Second text | `#626a78` |
| Lines and borders | `#e4e8f0` |
| Accent | `#0560fd`, hover `#0450d6` |
| Accent tint | `#e8f0ff` |
| Background | gradient `#f4f7fd` to `#e8effb` to `#f3f0fb`, 150° |
| Canvas dots | `#b9c7e0` at 55%, each 26 px |
| Connection lines | `#a9bbdb`, 2 px |
| Pod | `#eaf0fa`; shared pod `#e0eaff` with a `#b3cbfb` border |
| Overload | bar `#e89a35`, text `#9a5200` |
| Late | `#c01a2a` |
| Published label | `#dcf3e4` with text `#1c6b3d` |
| Not saved label | `#fff0d9` with text `#8c5000` |

**Position color, hot to cold:** background `#ffdfe2` → `#ffecd0` → `#dfeaff`, text `#c01a2a` → `#8c5000` → `#1452bd`, mixed in `oklab`.

**Group colors:** `#2f6fe4`, `#e0772b`, `#2e9e62`, `#8d55d6`, `#c79a12`, `#12919f`.

## Type

- Figtree, weights 400 to 700. Numbers have equal width.
- Base 13 px. Second text 12 px. Card titles 14 px. Group names 18 px. View titles 22 px.
- On touch screens, form fields are 16 px, so that iPhones do not zoom in.

## Shape and space

- Corners: fields and buttons 9 px, task cards 11 px, pods 13 px, stage cards 16 px, dialogs 18 px, group frames 22 px.
- Control height: 34 px with a mouse, 44 px on touch screens.
- Stage widths: 204, 234, 266, 250 (486 with five pods or more) and 232. Space between stages: 62. Frame padding: 24.

## Components

Group frame, stage header with **+**, stage card, intake card, task card, pod, shared pod section, hour bar, capacity line, position chip, waterfall, toolbar, selection bar, message with Undo, dialog, option card, tabs, and the work type editor.

## Motion

Tasks slide to their new place in 190 ms. If the person prefers less motion, nothing moves.

## Text in the interface

- Sentence case. Short and plain. No slogans and no emoji.
- Say what happens: "Refused" messages give the reason and the next action.
- Use the same word each time: group, card, pod, queue, work type, request.

## The name

**SwimlaneFronthouse** is one word. "Swimlane" is bold and "Fronthouse" is regular and grey.
