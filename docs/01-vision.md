# Vision

## The problem

Many teams plan work by the calendar. A manager holds meetings, makes a batch of work, and gives it to the team for the month. Two things go wrong:

1. **The team finishes early.** If the work ends on the 22nd and planning starts then, several days are lost each month.
2. **Nobody can see demand.** Requests arrive in chat, email and meetings. No list shows what is most important or who has space.

## The idea

Show supply and demand on one screen, and keep demand always on.

- **Demand** is all the work that people request. They can send a request at any time, through a form with fixed fields.
- **Supply** is the pods of people who do the work. When a pod has space, it takes the next item.

The visual model comes from the flight strips that air traffic controllers use. A strip is thin, has fixed fields, and shows its state by its position on the board.

## Codified work

Swimlane is for organizations with repetitive work. A marketing department can have 30 or 40 kinds of project, and each one has known steps, hours and days. Each department defines this catalog. People can request only what is in it.

This is strict on purpose. To add a new kind of work is a serious internal decision, not a field that a requester fills in. The results are:

- Requests arrive with a scope, an estimate and a schedule.
- Scope creep is easier to see and to refuse.
- Nobody enters the same project plan by hand again.
- Hours and loads can be compared.

A requester is not expected to know how the department does its work.

## Front house and back house

| | Fronthouse (this project) | Backhouse (later) |
|---|---|---|
| Job | Intake, priority, delegation | Project management and delivery |
| Question | What enters, who does it, and when? | Is the work done, and is it on time? |
| Data | Requests, queues, pods, hours, schedules | Progress, hours left, files, approvals |

Fronthouse is not a project management tool. When a project goes to a pod, Fronthouse will push its schedule and the people to a tool such as Motion, Monday, ClickUp or Asana. SwimlaneBackhouse can be our own tool for that job one day. Fronthouse comes first.

## Who it is for

Organizations that pay salaries and receive many similar requests: marketing departments and agencies, IT departments, design teams. The first user is the manager of one department.

## Principles

1. **People decide.** This version has no automatic priority. A person puts each item in its place.
2. **Show the truth about load.** A busy pod must never look free.
3. **Overload is permitted and visible.** A manager can preload a pod with more work than it has hours for.
4. **Forms are the only door.** Work that does not come through a form is not work.
5. **Simple screens.** If a feature needs a dashboard, it waits.
