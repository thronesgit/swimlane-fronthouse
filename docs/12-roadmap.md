# Roadmap

The order is a proposal.

## Next

1. **Host the demo.** Done with GitHub Pages. See [Hosting](13-hosting.md).
2. **Split the single file** into modules, with no change in behavior. See the [Refactor plan](16-refactor-plan.md).
3. **Real data.** Replace the sample catalog with the true hours and days of one department.
4. **Roles on steps and people.** See question 1 in [Open questions](11-open-questions.md).
5. **Hours of a person in two pods.** See question 11 in [Open questions](11-open-questions.md).

## Then

6. **Accounts and one shared board**, with a server.
7. **Public form links**, so that a requester does not need the board.
8. **Push to a delivery tool.** When a project goes to a pod: create the project, its steps, dates and people. Start with one tool. Keep the link, so that a second move does not create it again.
9. **Read progress back**, for hours left and completion.

## Parked by the owner

| Feature | Note |
|---|---|
| Reporting | The view exists and is empty on purpose |
| Forecasts and dashboards | Not now |
| Suggest a new work type | A separate internal process |
| Ad hoc form | More friction than normal forms, on purpose |
| Automatic priority | Ideas: age makes a card hotter, urgent tokens give a head start in days, a due date makes a card hot near its latest start |
| Alert when demand is too low | The first idea: a minimum number of days of ready work, and an alert when the queue goes below it |
| Quota of requests | For example, each expert submits two or three ideas each month |
| SwimlaneBackhouse | Our own delivery tool |
| Tasker and team views | The manager view comes first |

## Sketch of the push to a delivery tool

```
request enters a pod
  -> calculate the dates with plan()
  -> payload: project name, goal, due date, steps[{name, start, end, hours, owner}], people
  -> adapter for the tool
  -> save the external id on the request
```

Keep one internal payload and one small adapter for each tool. `Copy schedule` in the request details already makes this data as a table.
