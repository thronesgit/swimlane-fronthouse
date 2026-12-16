# Handoff to Claude Code

Date: 2026-12-16, version 10. This page is the context that the chat had and that a new session does not have.

## In one minute

SwimlaneFronthouse is a board for work intake and delegation. Requests enter through forms, wait in triage, go into a queue that a person sorts, and go to pods of people. It is not a project management tool. It is one page, `index.html`, with no server. The owner made it in short visual rounds in a chat, and the next work happens in Claude Code.

## What is true now

- `index.html` is version 10. The live demo serves the same file from `main`.
- 20 tests pass in Chrome: `npm test`.
- The saved state has version 10 (`S.v`). Boards from versions 4 to 9 are tested and open correctly.
- The sample board has one department, Marketing. All names and numbers are invented.

## The last two rounds

1. **Version 9.** The owner asked for three ways to set the pod hours: whole company, each department, each pod.
2. **Version 10.** The owner wanted a list, a Save, and a warning when a change loses values. The owner also asked about a contractor who works 20 h. An independent review agreed, and added two rules: delete the finer values, and keep the hours of a person separate from the policy.

Details: [Pods and capacity](05-pods-and-capacity.md), and review 4 in [Design reviews](19-design-reviews.md).

## What the owner has not answered

| Question | Today | Recommendation |
|---|---|---|
| How do the hours of a person in two pods divide? | They count in full in each pod, with a note | Typed hours for each pod. The review preferred an even split |
| Who gets each step of a project? | All people in the pod get all steps | A role on each step and on each person |
| Is the label "Set the default hours and target for" correct? | In use | Not confirmed by the owner. Ask |

All open questions are in [Open questions](11-open-questions.md).

## How to work with the owner

See "Working with the owner" in `CLAUDE.md`. In short: build, look at the result on a computer and a phone size, show it, then say what changed and what you assumed. Give an opinion. Ask for an independent review when a rule is not clear.

The configuration view says "department". The code and the board say "group". They are the same thing.

## Words that the owner chose

- **SwimlaneFronthouse**, one word. Not "Swim Lane".
- **Intake** and **Triage**. Not "Demand" and "Gate".
- **Hot** and **cold** for the order in a queue.
- **Owned** and **shared** for pods.

## A good order for the next work

1. Run the tests, and open the demo.
2. Ask the owner about the questions in the table above.
3. Do step 1 of the [Refactor plan](16-refactor-plan.md): split the file into modules with no change in behavior. The code is dense, so do this before large features.
4. Continue with the [Roadmap](12-roadmap.md).

## Steps for each change

1. Read the document for the area.
2. If the saved state changes, add a migration, increase `S.v`, and test a board from the old version.
3. Add a test. Run all tests.
4. Look at the result at 1440 px and at 375 px.
5. Update the document, [Decisions](10-decisions.md) and the [Changelog](18-changelog.md).
6. When a version is finished, put a copy in `archive/` with the ending `.html.txt`.
7. A push to `main` changes the public demo. Ask the owner first.

## Not tested

Safari, Firefox, real phones and tablets, screen readers, and boards with hundreds of tasks.

## Where the rest is

- **The private context** (the origin of the idea, the record of the conversation, work notes, market notes, the first drawing) is not in this repository, because it is public. The owner has it as a `private-context` folder. Put that folder in the repository folder on your computer. `.gitignore` excludes it.
- **An earlier copy of the page** is a private artifact on claude.ai. After the move, this repository is the only source.
