> Review from reading code and headless runs. No browser or server tests. Nothing here was built when it was written. Owner go-ahead, 24 December: build the logic now, content later.

# 09. Summary migration

**When:** last, after quests and achievements. Large. His ruling to remove the page stands. Only the timing is the team's.

| From Summary | Where in Avatar |
|---|---|
| Today's line and one thing to do | Top of the right side, always there |
| Birth chart, numbers, the four points above and below the body | Sky |
| Saboteurs and the layers above them | Pattern. The heaviest shows, the rest on a tap |
| Places and nerves | Body |
| Field and momentum | Energy |
| Marks earned | A list behind Whole |
| Quest | Its own screen. Today's step shows in the top card |

A quest may take over the one action at the top. It may not add a second.

## Steps

1. Write the full list of every Summary item. The table above is the outline, not that list.
2. Build each item in Avatar, reading the same record.
3. Add the redirect in `TABFOLD` (`engine/core.js`), which is empty for Summary today. At least nine callers still open the page.
4. Check a saved tab, a link, voice, search and any first arrival that still lands on Summary.
5. Retire the page. **Keep the files.** CQ reads archetypes from `ui/sumtalk.js`, and its morning lines come from the daily summary.

**The tab number is never reused or renumbered.**

**Tests that name Summary:** the reviews counted about 25, 22, and 39 with tools included. They counted different things. Count again at the start of the work.

**Going back:** until step 5 the old page is still there, and the redirect is one line.

**Mock-up note.** The Pattern tab drawn today shows five red bars with percents. The team would show the heaviest pattern by name and open the rest on a tap.

**Not done in Gate 0:** the item by item list and the list of callers.
