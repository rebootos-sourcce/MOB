# Mxx · Module name

Status line: level of done, date, what it was checked against.

## 1. Purpose
One paragraph. What this module is for, in plain words, and which of his requirements it answers.

## 2. State today
What exists in `studio/` and `recorder/` right now, with file names. What was measured. What is missing.

## 3. Components
A table: component, what it does, where it runs (page, worker, server), state (built, written not run, not built).

## 4. Contracts
What it reads and writes, in the shapes from `03-system-architecture.md`: assets, tools with their permission class, jobs, events. Give the tool list with input and output shapes.

## 5. How it connects
Which modules feed it and which it feeds. What goes out of date when its output changes.

## 6. Techniques
Three groups, each item with the source note it comes from (`research/Rn`): Build now, Build next, Frontier. Say what is chosen and why. Name what was rejected.

## 7. What the persona and the lookbook control here
Which fields from `05-style-personas-and-lookbook.md` this module reads.

## 8. Build steps by stage
Prototype, Demo, MVP. Numbered steps a builder can start on, each with its done test.

## 9. Acceptance tests
Checks that can be run. Unit tests, a smoke run, and one test only he can do.

## 10. KPIs this module owns
From `04-kpis.md`.

## 11. Risks, and decisions that are his
Risks with what to do about each. Decisions listed as his, each with a concrete example. Do not ask him here. This is the list.
