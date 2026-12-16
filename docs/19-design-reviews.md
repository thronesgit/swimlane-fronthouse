# Design reviews

Four independent AI reviews happened during the design. These are summaries.

## 1. Can lines split?

**Question:** is it logical that cards can merge but never split, with one Completed card in each group?

**Result:** yes, as a map of the usual paths. It fails if it also limits where a person can move a task. Limit the connections, not the tasks.

- A general form that gets design and copy work needs a person at triage who can send a task to a different queue.
- One queue to one pod group is enough, because the group can hold many pods.
- "More cards toward Intake" is true only if each card also has an input.
- A deleted card must never delete its tasks.

**Used:** all of it.

## 2. Which controls are standard?

**Question:** a plain left-drag must not move the canvas. What is the normal scheme?

**Result:** left-drag draws a selection box. Space + drag, Ctrl or Cmd + drag, the middle button, the wheel, or a hand tool move the canvas. Sources: the help pages of [FigJam](https://help.figma.com/hc/en-us/articles/1500004414582-Pan-and-zoom-in-FigJam), [Miro](https://help.miro.com/hc/en-us/articles/360017731053-Using-Miro-with-a-mouse-trackpad-or-touchscreen) and [n8n](https://docs.n8n.io/build/keyboard-shortcuts).

**Used:** all of it, except the menu on the zoom level, which is a click for 100%.

## 3. Should a shared pod show as sections in each department?

**Question:** is it a good idea to show a shared pod as a part inside each department?

**Result:** yes, if it is a view of one real pod. No, if it divides the time of the pod, because one part can be empty while a different department waits. The main danger is that an empty section looks like a free pod.

**Used:** one real pod with one true order, the load of the group, and a button that shows the work of the others. **Changed:** the review wanted all other tasks always visible. A button keeps the screen clean. **Changed later by the owner:** shares in percent of hours, which the review had advised to delay. With hour estimates they became useful, as a soft limit.

## 4. How must the pod hours policy change?

**Question:** the list has three policies (company, department, pod). What happens to the values when the policy changes, and where do the hours of a contractor live?

**Result:**

- Use a draft with one Save, and put the warning on the page, not in a second dialog.
- Delete the finer values at the Save. A warning about a loss is false if the values stay. Hidden values can also return later and change the hours.
- Do not use an average when the values differ. Use the company value.
- Hours belong to a person. A target is a policy. Thus, personal hours work with each policy and stay when it changes.
- A person in two pods: divide the hours evenly, and say so.

**Used:** all of it, except the even split. **Not used:** the split is a guess, and it changes numbers that the owner has seen. The hours count in full in each pod, with a note, until the owner decides. See [Open questions](11-open-questions.md).
