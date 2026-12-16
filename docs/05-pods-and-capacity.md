# Pods and capacity

## Available hours

```
available hours each week = people × hours per person × target utilization
example: 2 × 38.5 × 80% = 61.6 h
```

- Company values are in Configuration > Pod hours. The defaults are 38.5 h and 80%.
- A pod can replace the weekly hours, the target, or both. An empty field uses the company value.
- A pod with no people has no hours, and the card says so.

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
