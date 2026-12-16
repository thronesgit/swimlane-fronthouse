# Work types

A work type is a preset project or task. These are the values in the "Work type" field of an intake form. Each group has its own catalog.

![The editor](images/work-types.png)

## Kinds

- **Project:** two or more steps that make a waterfall.
- **Task:** one piece of work with hours and working days.

## Steps

| Field | Meaning |
|---|---|
| Name | What is done |
| Hours | Work hours for the pod |
| Days | Working days that the step takes |
| Starts | **After previous:** after all steps before it end. **With previous:** on the same day as the step before it |

Hours and days are different. A copy step can need 8 hours of work in 3 working days.

## Life of a work type

1. **Draft.** A new type starts here. It is not on any form.
2. **Published.** The editor checks it first: a name that no other type of that kind has, two or more steps for a project, a name and hours for each step, hours for a task.
3. **Taken off the forms.** It goes back to draft.

Edits stay in the editor as "Not saved" until a person saves them. They are lost when the page reloads.

**Changes apply to new requests only.** Each request keeps a copy of the steps from the day it came in. If a person deletes a work type, requests on the board keep their steps.

## Schedule calculation

Function `lay()` gives each step a start day and an end day. Function `plan()` gives dates.

- Working days are Monday to Friday. There are no public holidays yet.
- **With a due date:** the last step ends on the due date, and the dates go back from there. If the due date is on a weekend, it uses the Friday before.
- **With no due date:** the schedule starts when the pod can start it. The first task of a pod starts on the day that it entered the pod. For later tasks: today + (hours of work ahead ÷ available hours) × 5 working days.
- **Late:** the work must start before it can start. The due date turns red.

The calculation does not limit hours in a day. It trusts the days in the catalog.

## The sample catalog

The hours and days are invented. Replace them with real numbers. The same data is in [work-types.json](data/work-types.json).

### Projects

**Landing page** (`landing`): One new page, from the brief to the launch. Total 32 h.

| Step | Hours | Days | Starts |
|---|---|---|---|
| Brief | 3 | 1 | First |
| Copy | 8 | 3 | After previous |
| Design | 10 | 3 | After previous |
| Build | 8 | 2 | After previous |
| Review and launch | 3 | 1 | After previous |

**Email campaign** (`email`): One campaign with up to three emails. Total 16 h.

| Step | Hours | Days | Starts |
|---|---|---|---|
| Brief | 2 | 1 | First |
| Copy | 5 | 2 | After previous |
| Design | 4 | 2 | With previous |
| Build | 3 | 1 | After previous |
| Test and send | 2 | 1 | After previous |

**Article** (`article`): One article or case study of about 900 words. Total 18 h.

| Step | Hours | Days | Starts |
|---|---|---|---|
| Interview | 3 | 1 | First |
| Draft | 8 | 3 | After previous |
| Edit | 4 | 2 | After previous |
| Images | 2 | 1 | With previous |
| Publish | 1 | 1 | After previous |

**Report** (`report`): One report with a short summary. Total 10 h.

| Step | Hours | Days | Starts |
|---|---|---|---|
| Collect the data | 4 | 1 | First |
| Analysis | 4 | 2 | After previous |
| Review | 2 | 1 | After previous |

**Ad set** (`ads`): One set of ads in four sizes. Total 24 h.

| Step | Hours | Days | Starts |
|---|---|---|---|
| Brief | 3 | 1 | First |
| Copy | 5 | 2 | After previous |
| Design | 11 | 3 | With previous |
| Review | 2 | 1 | After previous |
| Launch | 3 | 1 | After previous |

**CRM workflow** (`flow`): One automated process in the CRM. Total 14 h.

| Step | Hours | Days | Starts |
|---|---|---|---|
| Map the process | 4 | 1 | First |
| Build | 6 | 2 | After previous |
| Test | 3 | 1 | After previous |
| Launch | 1 | 1 | After previous |


### Tasks

| Task | id | What the requester gets | Hours | Days |
|---|---|---|---|---|
| Web page edit | `edit` | A change to text or images on one page. | 2 | 1 |
| Social post | `social` | One post for one channel. | 1.5 | 1 |
| Contact list upload | `upload` | One list, cleaned and imported. | 2 | 1 |
| Image resize | `resize` | One image in up to four sizes. | 1 | 1 |

## Removed on purpose

"Something else" is gone. A person cannot request work that is not in the catalog. A process to suggest a new type, and a possible ad hoc form, are in the [roadmap](12-roadmap.md).
