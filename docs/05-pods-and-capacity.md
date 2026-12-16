# Pods and capacity

## Available hours

```
available hours each week = hours of all people in the pod × target utilization
example: (38.5 h + 38.5 h) × 80% = 61.6 h
with a contractor: (38.5 h + 20 h) × 80% = 46.8 h
```

A person works the **default hours**, or their **personal hours** if they have them. A pod with no people has no hours, and the card says so.

### The policy

![Pod hours in Configuration](images/pod-hours.png)

Configuration > Pod hours has a list, "Set the default hours and target for". One option is active for the full board.

| Option | Who has the two values (default hours, target) |
|---|---|
| **Whole company** (default: 38.5 h and 80%) | The company. All pods use the same values |
| **Each department** | Each department, for the pods that it owns. Shared pods have one line of their own, because they work for more than one department |
| **Each pod** | Each pod. The values are also in the menu of the pod |

The table shows the company, its departments and their pods. The input fields are in the rows of the active level.

### Save and warnings

- Nothing changes on the board before **Save changes**. The table shows the old and the new available hours. One Save is one undo step.
- The draft stays when a person opens a different tab or view. The browser warns before a reload.
- **To a finer policy** (company to department to pod): each row starts with the values that it uses now. No hours change.
- **To a coarser policy:** the finer values are deleted. Before the Save, a warning says how many pods, or which departments, lose their values. If all values are the same, the note says that nothing is lost.
- A coarser level takes a value only if all its pods with people agree on it. If they do not agree, it takes the company value. There is no average, because nobody chose that number.
- After a reload, undo cannot bring deleted values back.

### Personal hours

- The **People** table lists each person in a pod. Type hours only for a person who does not work the default hours, for example a contractor.
- Personal hours belong to the person. They work with all three policies, and they stay when the policy changes.
- The target also applies to personal hours: 20 h at 80% gives 16 h.
- The name is the identity. Capital letters do not matter. The same name in two pods is one person.
- A person who leaves all pods keeps the hours, with the note "No pod". Empty the field to remove them.
- The hours of a person in two pods count in full in each pod. The table shows a note. See [Open questions](11-open-questions.md).

## Load

`load = estimated hours of all open tasks in the pod ÷ available hours`

- The bar is blue up to 100%. The part above 100% is orange.
- Overload is not an error. No message stops it.
- A task with no estimate counts as zero, and the pod shows a warning.
- A task counts its full estimate until it is completed. Progress belongs to the delivery tool.

## Pod queue

Each pod has its own order. The line **Next week and later** shows where the available hours end. A task is above the line if it starts before the hours are full. Tasks below the line are preloaded.

## Owned and shared pods

![Settings of a shared pod](images/shared-pod-settings.png)

- An **owned** pod works for one group.
- A **shared** pod works for two or more groups. A group can have both kinds.

A shared pod is **one real pod**. It shows as a section in each group that uses it.

### Shares

- The workspace owner gives each group a percentage. The total must be 100%.
- The budget of a group is the available hours × its share. Example: 60% of 61.6 h is 37 h.
- A share is a soft limit. A group can go over it. A hard limit would keep people idle when a different group does not use its share.

### What a group sees

- Its own tasks, with their true position in the pod.
- Its hours against its budget.
- A button such as "Show 2 tasks from IT", which shows the work of the other groups in the true order. Without this, a busy pod could look free.

### Order

- A new task goes to the bottom of the pod.
- A group can change the order of its own tasks only. They use the same positions, so they cannot move in front of a different group.
- The pod settings have one list of all tasks. The order between groups is set there.

### Changes

- A pod can change from owned to shared and back. It can go back only when the other groups have no tasks in it.
- A group cannot leave a shared pod while it has tasks there, or if it is the group's only pod.
- When a group is deleted, the other groups get its share. If one group is left, the pod becomes owned.
