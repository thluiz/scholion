---
title: "How the Claude Code team does code review"
date: '2026-12-21T14:03:23+00:00'
category: webclip
summary: 'Claude Code''s team moved most code reading to automated reviewers, scales human approval by risk, and relies on fast rollback. PRs merged more than doubled while reverts fell over 40 percent.'
tags: ["code-review", "ai-agents", "claude-code", "software-engineering"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "How the Claude Code team does code review"
    url: "https://claude.dev/blog/solving-code-review-at-anthropic/"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/claude-dev--how-the-claude-code-team-does-code-review.md"
    kind: repo
---

The Claude Code team says Claude writes about 90 percent of the product's code, so line-by-line human review no longer scales. From June to September, merged pull requests more than doubled while the share reverted fell by more than 40 percent. They kept review but moved most of the reading to machines, aiming to save human time and attention for problems only people can solve, and made mistakes quick to undo.

The post treats "did a human read the code?" as an imprecise proxy for asking what could go wrong and which check, automated or human, is the right one to catch it. Review now runs continuously rather than as a gate at the end. The goal is that most PRs merge with at most one human in the loop, with no rise in reverts or incidents. Human approvals per PR, comments, and wait time are measured, with revert and incident rates as the guardrail.

## Reading notes

- Code review does two jobs: finding and fixing issues before shipping, and spreading shared context about the codebase. The post focuses mostly on the first.
- Changes landing per day in Anthropic's monorepo went from about 2,500 in May to more than 30,000 in September. Claude Code has its own repository but faces similar pressure.
- Layer 1 is verification before a PR exists: Claude runs tests, a build, or a screenshot comparison and shows the output, then a subagent reviews the diff with fresh context. Boris Cherny estimates that giving Claude a way to verify its work makes results two to three times better.
- When the automated reviewer keeps flagging the same thing, the team fixes it at the source through a skill, a lint rule, `CLAUDE.md` (project stack, conventions, goals), or `REVIEW.md` (written by code owners, short, caps nits, lists paths to skip, asks for file and line evidence).
- Layer 2 is an AI review on every PR. After the research preview launched, the share of internal PRs with substantive review comments rose from 16% to 54%. Several agents look for bugs, a separate group votes on each finding, and only agreed findings are posted, tagged Important, Nit, or Pre-existing. Every finding must be fixed or resolved with a reason.
- Layer 3 is a security review that blocks merging while any bug or security finding is still open. A finding clears on its own if a later commit fixes it.
- Layer 4 is the usual automated checks (lint, types, cross-platform tests, build). The PR template asks how the change was tested and how to undo it, and the person who requested the change signs off.
- Layer 5 is human approval scaled by risk: none for low-risk changes once automated checks are green, one person for medium, two for high. A classifier sets the tier from the change, not the author, and only trusted authors get lighter paths. An agent's approval never counts as a human's. Whoever prompted an agent-written PR counts as a required reviewer. An approval covers one specific commit.
- Layer 6 is a merge queue that re-runs checks against main, feature flags that expose changes to Anthropic employees first, and a `latest` channel ahead of `stable`.
- Layer 7 is fast detection and rollback: flags that turn off without a deploy, a weekly on-call rotation, and incident reviews asking which layer should have caught the issue. Circuit breakers that tighten approval when revert and incident numbers move do not exist yet, and engineers want them before more code moves to zero-human merges.
- Past incidents, with their fix-forwards and reverts, form an eval set that the reviewer runs against daily. Noise is measured by how authors respond to comments (fixed, wrong, intentional, unimportant) and by running the reviewer on known-clean PRs. Noise costs more when the author is an agent, since each nit triggers another commit and another round.
- One CLI PR went through more than fifty review-and-fix rounds overnight. About 59% of what the reviewer kept flagging was code present since its first pass. Fixes: a three-round cap, diff-only re-review after the first few passes, flagging the class of bug, and no repeated findings. Review agents also run nightly over existing code.
- Humans keep deciding whether to build something, reviewing risky code (billing, the auto-updater, CI workflows) and architecture that sets patterns, reading the evidence, and owning the outcome of every change.
- For shared context, the team has no formal process. People ask Claude to write an explainer for the exact slice of code they need, or to build a small visualizing artifact. Open Slack channels also let people see what others are building.
- Under "you land it, you own it", the author usually fixes what breaks. Changes are small, everything is reversible, blast radius sets the bar, regressions surface quickly, and incident reviews look at the system rather than assign blame.
- Agents make starting work cheap, so some PRs get closed or reshaped after a teammate questions direction in the thread. Raising a different direction early works better than a blocking comment on a finished PR.
- The adoption checklist covers pre-PR checks and a `REVIEW.md`, CI plus an AI reviewer and security review on every PR, written risk tiers with CODEOWNERS and branch protection, a merge queue with flags and staged releases, turning incidents into an eval set, and measuring human time with revert and incident rates as the guardrail.
- Code Review's product posts findings, not approvals. The team's own repos let owners decide which low-risk changes merge on automated checks alone, and that line keeps moving.
