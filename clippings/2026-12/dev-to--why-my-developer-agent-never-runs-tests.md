---
url: "https://dev.to/shubham399/why-my-developer-agent-never-runs-tests-and-the-rules-that-keep-it-on-task-4odg"
captured_at: "2026-12-21T14:07:26+00:00"
title: "Why my developer agent never runs tests, and the rules that keep it on task"
domain: "dev-to"
---

## [](#summary)Summary

The developer agent writes code and never runs a test. It builds every acceptance criterion and every point in the tech lead's brief, reads the tests to learn what they expect, and hands the finished change to `qa`, the only agent that runs tests. It cannot touch the tests, and it may touch only the files it was given, plus callers it breaks. If the same cause fails twice, or QA still fails after 3 rounds, it stops and reports `BLOCKED`. The file has 10 rules and 8 tools, and this post does not measure whether that ships more code or less.

**Previously in this series:** [Part 2, Tests first, PASS last](https://shubhkumar.in/blogs/the-tech-lead-plans-writes-the-tests-and-runs-the-loop?utm_source=dev_to) covered how the tech lead reviews a ticket, writes failing tests, and runs the loop. This part covers the developer it hands the work to.

_The rules that stop a coding agent from doing more than the ticket, or less._

Left alone, a coding agent adds helpers, options, and "while I'm here" cleanups. Each one is more code to review, more code that can break, and more noise around the real change.

It also does the opposite. It writes half the change, runs the tests, and patches whatever turns red. The tests end up steering the design, one failure at a time.

The developer agent is built against both habits. It runs with `ponytail`: ask if the thing needs to exist, reuse what is in the repo, use the standard library, then write code. And it never sees a test run.

## [](#what-i-built)What I built

The developer file is one screen of rules. It runs on Sonnet 5.5. It gets a brief from the tech lead with the ticket, the test paths, the exact test command, the allowed files, and the worktree path. It has no chat with me and no view of the plan.

That sounds thin until you watch a coding agent with the whole conversation. It starts solving the discussion instead of the ticket. The brief removes that option.

The test command is in the brief, but the developer does not run it. It passes it on to `qa`, which runs on Haiku 5.5 and has no edit tools.

Write the brief before you write the agent file. The brief is the contract, and the rules only protect it.

## [](#the-developer-is-defined-by-what-it-cannot-do)The developer is defined by what it cannot do

Here is the whole rule set, as the file has it today:

*   Never edit, skip, delete, or weaken the tests. If a test looks wrong, stop and say so in your report.
*   Touch only the files the tech lead listed, plus callers your change breaks.
*   Reuse what the repo already has before writing new code.
*   Spawn only `qa`, and only 1 at a time. Wait for its verdict before spawning another; reuse it with SendMessage. Spawn no other agent, never `general-purpose` or an unnamed agent.
*   Send QA only finished work. Before you spawn `qa`, every acceptance criterion and every point in the brief is implemented, you have read the tests to know what they expect, and no `TODO`, stub, placeholder, or commented-out code is left in your diff (check `git diff`). Never send partial code to QA to see what fails.
*   When the change is complete, spawn `qa` yourself with: the ticket, the test file paths, the test command, your changed files, and the worktree path.
*   On a QA `FAIL`, fix only what it names, then spawn `qa` again (SendMessage to the same qa ID). Solve it yourself; do not go back to the tech lead for a normal `FAIL`.
*   On a QA `INVALID`, stop and report `INVALID` with the QA report. The tests are the tech lead's to fix.
*   If the same cause fails twice, or QA still fails after 3 rounds, stop and report `BLOCKED` with the last QA report. The tech lead consults the advisor.
*   Report `DONE` only after a QA `PASS`.

[![The developer's eight tools and listed files on the left, blocked actions on the right, with the two-strike stop rule below](https://media2.dev.to/dynamic/image/width=800%2Cheight=%2Cfit=scale-down%2Cgravity=auto%2Cformat=auto/https%3A%2F%2Fimagedelivery.net%2FlLmNeOP7HXG0OqaG97wimw%2F95a7ced4-fd82-4716-a6d0-b434f9e2b1f7%2F0d2230a6-d0e8-4a3c-800e-2bc7cbc89240%2Fpublic)](https://media2.dev.to/dynamic/image/width=800%2Cheight=%2Cfit=scale-down%2Cgravity=auto%2Cformat=auto/https%3A%2F%2Fimagedelivery.net%2FlLmNeOP7HXG0OqaG97wimw%2F95a7ced4-fd82-4716-a6d0-b434f9e2b1f7%2F0d2230a6-d0e8-4a3c-800e-2bc7cbc89240%2Fpublic)

Each rule closes off one way things go wrong.

Listing the files keeps the diff small. The exception for broken callers keeps that rule from breaking the build, since changing a function's shape means fixing its callers. Fixing only what QA names stops a QA report from turning into a new round of rewrites.

Copy the two prohibitions into your own file first: no test edits and no unlisted files. Those two prevent most of the damage.

## [](#the-developer-never-runs-the-tests)The developer never runs the tests

An earlier version of this file said "run the given test command until it passes." That rule is gone.

So how does the developer know it is done? It reads. It reads the ticket's acceptance criteria, the tech lead's brief, and the test files, so it knows what the tests expect before it writes a line. Then it builds all of it. Not the first criterion, not the easy half.

Before it hands off, it checks `git diff` for anything unfinished: a `TODO`, a stub, a placeholder, a block of commented-out code. If one is there, the work is not done, and QA does not see it yet.

Think of a student who can rerun the answer key as often as they like. They stop learning the subject and start learning the key. Take the key away and they have to read the question.

The rule also keeps one agent from both writing the code and grading it. QA cannot edit code, so it has no reason to go easy on a test. The developer cannot run tests, so it cannot patch until green and call that done.

The cost is real. Every check now goes through QA, and a QA round is slower than a local test run. That is why the rule says "finished work only." A round spent on half-built code tells you nothing you did not already know.

If your coding agent runs tests in a loop, try taking the command away for one ticket. Watch whether it reads the tests more closely.

## [](#the-tool-list-is-short-on-purpose)The tool list is short on purpose

The developer's tools are `Read, Edit, Write, Bash, Grep, Glob, Agent, SendMessage`. `Bash` is there for `git diff` and the commands a change needs, not for the test run. The `Agent` tool is there for one reason: to spawn `qa`. The rules allow only `qa`, one at a time, never `general-purpose` or an unnamed agent. `SendMessage` lets it send the next round to the same `qa` instead of starting a fresh one.

It has no ticket tracker, chat, or web access. It reads code, edits code, and asks QA.

It also cannot see my chat or the tech lead's reasoning. All it has is the brief. That works fine. A clear ticket and a set of tests are enough, and the story of how the plan was made adds nothing.

Check your tool list for one tool the agent does not need. Remove it and run a ticket. The missing tool is easier to notice than a rule the model ignores.

## [](#two-strikes-then-stop)Two strikes, then stop

The last rules matter most. On a normal `FAIL`, the developer fixes what QA named and sends it back. It does not go to the tech lead for that. But if the same cause fails twice, or QA still fails after 3 rounds, the developer stops and reports `BLOCKED` with the last QA report. It does not try again.

The third attempt at the same idea rarely differs from the first two. Agents loop on one wrong theory, each time with a slightly different patch. A hard stop turns a long loop into a short question.

[![Two failed rounds with the same cause lead to BLOCKED, then the tech lead asks the advisor; two BLOCKED reports stop the loop](https://media2.dev.to/dynamic/image/width=800%2Cheight=%2Cfit=scale-down%2Cgravity=auto%2Cformat=auto/https%3A%2F%2Fimagedelivery.net%2FlLmNeOP7HXG0OqaG97wimw%2F95a7ced4-fd82-4716-a6d0-b434f9e2b1f7%2F25285e03-3857-42a8-9211-3c3aa5ba8ad9%2Fpublic)](https://media2.dev.to/dynamic/image/width=800%2Cheight=%2Cfit=scale-down%2Cgravity=auto%2Cformat=auto/https%3A%2F%2Fimagedelivery.net%2FlLmNeOP7HXG0OqaG97wimw%2F95a7ced4-fd82-4716-a6d0-b434f9e2b1f7%2F25285e03-3857-42a8-9211-3c3aa5ba8ad9%2Fpublic)

The developer never calls the advisor itself. The tech lead runs on Opus 5.5 with Fable as its advisor. On `BLOCKED`, the tech lead consults Fable (the second of its three moments, see part 6) and sends the guidance to the same developer by `SendMessage`. The advisor reads the whole conversation, including both failed attempts. A fresh opinion beats another blind attempt. After 2 `BLOCKED` reports on one ticket, the tech lead stops and brings me the last QA report.

`INVALID` is a different exit. It means QA thinks the tests are wrong, and the developer stops because the tests are not its to fix.

Write the stop rule as a count, not a feeling: the same cause twice, or three failed rounds. A model can follow a count.

## [](#the-pasted-qa-report-saves-a-qa-run)The pasted QA report saves a QA run

The developer reports in caveman style, short and exact.  

```
STATUS: DONE | BLOCKED | INVALID
CHANGED: <file list>
QA: <last verdict, rounds used>
QA_REPORT: <on DONE, QA's last report, pasted in full>
NOTES: <blockers, suspect tests, skipped items>
LEARNED: <lessons saved, or none>
```

Enter fullscreen mode Exit fullscreen mode

There is no `TESTS` line any more. The developer has no test counts to report, because it ran nothing.

`QA_REPORT` took its place. On `DONE`, the developer pastes QA's last report in full. If nothing in the worktree changed after that report, the tech lead takes that `PASS` as its own validation and skips a second QA run. If the tech lead touched a test or a file after it, it spawns its own `qa` with the `CHANGED` list. `NOTES` is where a suspect test gets flagged without the developer touching it.

Keep the field names stable across runs. A renamed field breaks the next agent's parser, and the loop loses the fact you needed.

## [](#memory-carries-the-lesson-forward)Memory carries the lesson forward

The developer keeps project memory. It reads it at the start of a run and applies it. After a QA `FAIL`, it saves the cause and one rule that prevents it. The file's example: "repo uses `logger` from `@app/common`, not `console`." It also saves repo facts it had to dig for: build quirks, helpers, and env vars the tests need.

One lesson per line, with the date. Update a lesson instead of adding a near copy. Delete lessons that proved wrong. Keep `MEMORY.md` under 150 lines.

Memory matters more now that the developer cannot run tests. The only feedback it gets is a QA report, so each lesson from a `FAIL` is worth saving.

Give the developer memory only after the first repeated failure. A memory file with no failures in it collects guesses.

## [](#results-five-rules-five-failures)Results: five rules, five failures

Rule

Failure it closes

No test edits

A developer weakening a test to get green

Listed files only, plus broken callers

A diff that spreads across the repo

Finished work only, no test runs

Half-built code sent to QA to see what fails

Fix only what QA names

A QA report that triggers a rewrite

Two strikes, then `BLOCKED`

A loop on one wrong theory

The table is design accounting, not a measured defect count. Each row pairs a rule with the failure it is written against.

Pick the one rule that matches a failure you already had. Add it to your file and run the next ticket with it.

## [](#what-this-does-not-prove)What this does not prove

I did not compare this agent against an unconstrained one on the same tickets. I cannot give you a defect rate, a review time, or a line count. The leash is a set of limits that made my runs easier to review, and that is the claim.

I also have no numbers on the no-tests rule. I do not know if it adds QA rounds or saves them. A developer who never runs the tests can sound like the bug, not the fix. The bet is that one agent should not grade its own work.

The leash can also block a legitimate fix. A change that truly needs a new file outside the list has to stop and ask. That costs a round trip. I accept it because the alternative is a diff I did not expect.

The two-strikes rule may stop on a hard but solvable bug. The hand-back to the tech lead and the advisor is the escape hatch, not a retry button. If the same ticket blocks twice, the ticket or the tests are usually wrong.

On a one-file fix, the brief and the QA rounds add overhead. Use the leash where a stray change is expensive.

If the leash blocks too often, widen the file list for that ticket instead of removing the rule. The rule is doing its job.

## [](#try-it)Try it

1.  Write the ten rules into the developer file.
2.  List the 8 tools and remove anything else.
3.  Take the test run away from the developer and give it to a QA agent with no edit tools.
4.  Add the `git diff` check for `TODO`, stubs, placeholders, and commented-out code before QA.
5.  Add the 3-round and two-strike stop rule.
6.  Fix the report field names, with `QA_REPORT` pasted in full on `DONE`.
7.  Add the 150-line memory limit.
8.  Run one ticket and count the QA rounds it used.

Start with the first two rules and the finished-work rule. The stop rule is what turns a loop into a question.

I build payment and agent systems at work; these agent files come from my own use, not a customer setup.

Would your coding agent still finish the ticket if you took away its test command?

## [](#references)References

*   Claude Code advisor docs: [https://code.claude.com/docs/en/advisor](https://code.claude.com/docs/en/advisor)

I post here every Wednesday and Sunday. Subscribers get each post one slot early, so Sunday's post reaches them on Wednesday

[Subscribe](https://www.shubhkumar.in/newsletter?utm_source=dev_to&utm_medium=referral&utm_campaign=newsletter-cta)
