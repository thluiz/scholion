---
title: "Why my developer agent never runs tests, and the rules that keep it on task"
date: '2026-12-21T14:07:26+00:00'
category: webclip
summary: 'The author describes a developer agent that cannot run tests or edit them, touches only listed files, hands finished work to a QA agent, and stops after two same-cause failures or three failed rounds.'
tags: ["ai-agents", "coding-agents", "agent-design", "qa"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Why my developer agent never runs tests, and the rules that keep it on task"
    url: "https://dev.to/shubham399/why-my-developer-agent-never-runs-tests-and-the-rules-that-keep-it-on-task-4odg"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/dev-to--why-my-developer-agent-never-runs-tests.md"
    kind: repo
---

The author describes the developer agent in a multi-agent coding setup. It writes code but never runs a test. It reads the ticket, the tech lead's brief, and the test files to learn what is expected, builds everything, and then passes the finished change to a separate `qa` agent, the only one that runs tests. The design targets two habits of unconstrained coding agents: adding unrequested extras, and writing half a change and letting failing tests steer the design.

The file has 10 rules and 8 tools. The agent cannot touch the tests and may edit only the listed files plus callers it breaks. After the same cause fails twice, or QA still fails after 3 rounds, it stops and reports `BLOCKED`. The author states that the post does not measure whether this ships more or less code, since no comparison against an unconstrained agent was run.

## Reading notes

- Left alone, a coding agent adds helpers, options, and cleanups, or writes half a change and patches whatever turns red. The developer agent runs with `ponytail`: ask whether the thing needs to exist, reuse repo code, use the standard library, then write.
- The agent runs on Sonnet 5.5 and receives a brief with the ticket, test paths, exact test command, allowed files, and worktree path. It sees neither the chat nor the plan, so it solves the ticket and not the discussion around it. The author advises writing the brief before the agent file.
- Core rules: never edit, skip, delete, or weaken tests (flag a wrong-looking test in the report); touch only listed files plus broken callers; reuse existing repo code; spawn only `qa`, one at a time, reusing it through SendMessage.
- Before spawning `qa`, every acceptance criterion and brief point must be implemented, and `git diff` must show no `TODO`, stub, placeholder, or commented-out code. Partial code is never sent to QA to see what fails.
- On a QA `FAIL` the agent fixes only what is named and resubmits without going back to the tech lead. On `INVALID` it stops, because the tests belong to the tech lead. `DONE` is reported only after a QA `PASS`.
- An earlier version said to run the test command until it passes, and that rule was removed. The author compares it to a student who can rerun the answer key and ends up learning the key instead of the subject.
- Separating roles means QA, which has no edit tools and runs on Haiku 5.5, has no reason to go easy on a test, and the developer cannot patch until green. The cost is that every check goes through a slower QA round, which is why only finished work is sent.
- The tools are `Read, Edit, Write, Bash, Grep, Glob, Agent, SendMessage`. `Bash` serves `git diff` and needed commands, not the test run, and `Agent` exists only to spawn `qa`. There is no tracker, chat, or web access.
- The stop rule is written as a count, not a feeling. A third attempt at the same idea rarely differs from the first two, so a hard stop turns a long loop into a short question.
- On `BLOCKED`, the tech lead (Opus 5.5, with Fable as advisor) consults the advisor, which reads the whole conversation including both failed attempts, and sends guidance to the same developer. After 2 `BLOCKED` reports on one ticket, the tech lead brings the last QA report to the author.
- The report format has fields STATUS, CHANGED, QA, QA_REPORT, NOTES, and LEARNED. The old `TESTS` line is gone because the developer runs nothing. On `DONE` the QA report is pasted in full, and if nothing changed afterward the tech lead accepts that `PASS` and skips a second QA run.
- The developer keeps project memory: after a QA `FAIL` it saves the cause and a preventive rule, plus repo facts such as build quirks, helpers, and env vars. One lesson per line with a date, no near-duplicates, wrong lessons deleted, `MEMORY.md` under 150 lines. The author suggests adding memory only after the first repeated failure.
- A table pairs five rules with the failures they close: no test edits, listed files only, finished work only, fix only what QA names, and two strikes then `BLOCKED`. The author calls it design accounting, not a measured defect count.
- Stated limits: no comparison with an unconstrained agent, and no data on whether the no-tests rule adds or saves QA rounds. The leash can block legitimate fixes that need an unlisted file, costing a round trip. On one-file fixes the overhead may not pay off. If it blocks too often, widen the file list for that ticket instead of dropping the rule.
- The suggested path: write the ten rules, limit the tools to the eight, give the test run to a QA agent without edit tools, add the `git diff` check, the stop rule, fixed report fields, and the memory limit, then run one ticket and count QA rounds.
