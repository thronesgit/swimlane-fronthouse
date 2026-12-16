# Product model

## Objects

- **Group:** one department, such as Marketing. It is a frame on the canvas with a name and a color.
- **Stage:** one of five fixed columns: Intake, Triage, Queue, Pods, Completed.
- **Card:** a box in a stage. A group can have many cards in a stage.
- **Line:** the connection from a card to a card in the next stage.
- **Pod:** a small team in a pod group card. A pod is owned or shared.
- **Request:** one piece of work. It is a **project** (many steps) or a **task** (one piece of work).
- **Work type:** a preset project or task in the catalog of a group.

## Flow

```
Intake form ─┐
             ├─> Triage ──> Queue ──> Pod group ──> Completed
Intake form ─┘
```

1. A person submits a form. A request appears at the top of the triage card that the form is connected to.
2. A person drags it into the queue and puts it in order, hot to cold.
3. A person drags it into a pod. The pod has its own order.
4. A person drags it to Completed. The hour count stops.

## Rules

1. The order of the stages never changes.
2. Each card except Completed has exactly one exit, to a card in the next stage of the same group.
3. Merges are permitted: two forms can feed one triage card. Splits are not.
4. Each card except Intake needs at least one input.
5. Each group has exactly one Completed card.

From rules 2 and 4: each stage has at least as many cards as the next stage. Thus, the number of cards can only increase toward the left.

**Why lines do not split:** a split needs a rule or a person to select the path. Triage is that person. If work must go to a different queue, a person drags it there.

**Lines do not limit people.** A person can drag any task to any triage, queue or pod, in any group. This is the most important exception. Without it, each queue would need its own form.

## What the interface does to protect the rules

| Action | Behavior |
|---|---|
| New group | Creates a project form, a task form, and one card in each other stage, connected |
| Add a card | Also creates the cards that must feed it, or moves an existing card that its target does not need |
| Change a line | Refused if the old target would have no input. A message tells why |
| Delete a card | Refused if it is the only one in its stage or the only input of its target |
| Tasks in a deleted card | Move to a different card in the same stage |
| Pods in a deleted pod group | Move with their tasks |
| Delete a form | Its tasks stay on the board, and show "closed form" as their source |
| Delete a group | Refused while it has open tasks, or if it is the only group. Its completed tasks are deleted |
| Any action | Can be undone |
