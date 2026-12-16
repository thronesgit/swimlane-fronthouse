# Decisions

**Owner** means that the product owner decided it. **Default** means that it was chosen during the build, and the owner has not confirmed it.

## In force

| Decision | By | Reason |
|---|---|---|
| Intake and delegation only, not project management | Owner | Delivery belongs to other tools, or to Backhouse |
| The name is SwimlaneFronthouse, one word | Owner | It pairs with a possible SwimlaneBackhouse |
| Stages run left to right | Owner | The first versions ran right to left, as on the first whiteboard drawing |
| No automatic logic in this version | Owner | People must be able to use the basic board first |
| Lines merge and never split | Owner, reviewed | A split needs a rule. Triage is the place where a person decides |
| A person can drag any task anywhere | Default, from the review | Without it, each queue needs its own form |
| Groups, not free movement of cards | Owner | A group is a full set of stages. It replaced an idea to move each card up and down |
| Cards are placed automatically | Default | It keeps the lines easy to read |
| One Completed card in each group | Owner | One result for each department |
| Two kinds of pod, owned and shared | Owner | Easier than a separate shared section |
| Shares in percent of hours | Owner | Estimated hours make a share something that people can check |
| A share is a soft limit | Default | A hard limit keeps people idle |
| 38.5 h per person | Owner | Normal week |
| 80% target utilization | Owner's example, used as the default | It can change for the company, a department or a pod |
| One of three levels sets the pod hours: company, department or pod | Owner | Companies have different policies |
| Only one level is active at a time | Default | It is always clear where a number comes from. Before version 9, a pod could replace a company value |
| A policy change needs a Save, and warns about the loss | Owner, reviewed | It changes the hours of many pods at one time |
| A coarser policy deletes the finer values | Owner, reviewed | Hidden values can return later and change the hours with no warning |
| Personal hours are separate from the policy | Default, from the review | A contractor works 20 h with each policy. Hours are a fact about a person, and a target is a policy |
| The hours of a person in two pods count in full in each pod, with a note | Default | An even split is a guess. It is an open question |
| Shared pods have their own line when departments set the hours | Default | A shared pod is one real pod, so it cannot have the hours of two departments |
| Each pod has its own queue, and overload is permitted | Owner | Managers want to preload pods |
| No warnings for overload | Default | Overload is normal, so the bar shows it and nothing stops it |
| The clock shows total hours, not working hours | Owner | Working days are different in an international team |
| Two kinds of form, project and task | Owner | A project is a waterfall of tasks |
| Each department has its own catalog | Owner | Departments know their own work |
| "Something else" is removed | Owner | All work must be codified. New types are an internal process |
| New types start as drafts | Default | It makes a new type a deliberate act |
| Requests keep a copy of their steps | Default | An edit must not change work that has started |
| No "hours left" | Default | Progress is delivery data |
| Light mode only | Owner | Visual direction |
| Left-drag selects, and does not move the canvas | Owner, reviewed | It is the standard in canvas tools |

## Replaced ideas

| Idea | Why it went away |
|---|---|
| Heat score that grows with age, with urgent tokens | No automatic logic for now. It is in the [roadmap](12-roadmap.md) |
| Three lanes: urgent, fixed date, standard | Replaced by one queue, then by manual order |
| Days of ready work against a minimum, at the top | Removed to make the screen simpler |
| Team load chart and cost forecast | No capacity to build dashboards now |
| Form always visible on the board | The form is the source, not the main job of this view |
| Dropdown, Accept and Decline in triage | Replaced by drag and drop |
| Cards that split, with a rule on the line | Replaced by the merge-only rule |
| One shared section with one shared queue | Replaced by shared pods. It had one advantage: one place to compare the priorities of all departments |
| Work types that all groups share | Replaced by a catalog for each group |
