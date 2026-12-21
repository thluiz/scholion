---
title: "How to Measure the Human Cost of Agent Work"
date: '2026-12-21T14:32:03+00:00'
category: webclip
summary: 'Proposes a collection protocol for logging human minutes and agent spend per accepted task, with failures in the denominator, and a separate baseline comparison before claiming savings.'
tags: ["ai-agents", "measurement", "human-review", "productivity"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "How to Measure the Human Cost of Agent Work"
    url: "https://cutler.sg/blog/2026-10-measure-agent-review-time"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/cutler-sg--how-to-measure-the-human-cost-of-agent-work.md"
    kind: repo
---

The post proposes a protocol, not a completed experiment, for replacing assumed oversight time with measured human effort when planning around agents. The immediate question is how much human effort and agent spend a workflow consumes per completed task at an agreed quality bar. Showing that it saves time compared with another method needs a separate comparison.

The protocol registers tasks before work starts, keeps three clocks apart (active human time, task turnaround and agent runtime), and attaches spend to every attempt. Unit costs are computed over all started work, so rejected, abandoned and pending tasks stay in the numbers. Savings claims require a baseline of comparable tasks assigned to each workflow before execution.

## Reading notes

- Choose one task class, write eligibility rules and register every selected task up front, so only runs people find worth sharing are not collected.
- The business task is the unit and every agent attempt sits beneath it. A new chat does not reset accumulated cost, and each attempt gets a disposition of accepted, rejected or not reviewed, with reason and evidence.
- Acceptance yield (accepted candidates over evaluated candidates) is reported apart from task completion, and unreviewed candidates are disclosed. A task finished after a human takeover counts as completed but carries an explicit completion mode, and takeovers are reported separately.
- Active human time is split into briefing, supervision, review, rework and verification. The timer pauses while the agent runs unattended, and every reviewer's person-minutes count. Shared intervals need a consistent splitting rule so the same minutes are not logged against several agents.
- Task turnaround ends at accepted, rejected or abandoned, including time in review queues. A rejected patch does not stop the clock if another attempt or takeover follows. Pending tasks are reported by age at the cutoff.
- A missed timer entry is missing data rather than zero minutes, and reconstructed intervals are labelled estimated. Shared setup and maintenance go into a separate overhead record, so task-only and overhead-inclusive costs can be told apart.
- Spend covers generation, retries, tool charges, automated verification and evaluator agents. Actual provider charges are preferred, estimates keep their pricing date and assumptions, subscriptions and shared infrastructure are allocated by a declared rule, and any hourly rate is stated separately from observed effort.
- For a closed cohort with complete records: human minutes per accepted task, agent spend per accepted task and acceptance rate (accepted over started). The synthetic example of three tasks, 45 minutes and $6 with two accepted gives 22.5 minutes and $3 per accepted task. The ratios are undefined when nothing is accepted.
- Pending tasks make any ratio provisional, and missing measurements make an observed-only ratio a lower bound. Totals freeze at the cutoff, later defect repairs are reported as separate increments, and the original acceptance decision is preserved.
- The record alone can show expensive review or frequent rescue, but not that an agent caused them. Claiming savings needs comparable tasks, the same acceptance bar, a qualified reviewer and ideally randomisation within task classes before execution, as in METR's early-2025 developer study. Timing yourself manually after the agent already solved the task is discouraged.
- Following the SPACE framework's multidimensional view of productivity, time and cost sit alongside acceptance and defects. A shorter review might reflect an easier artifact or a weaker review, which the timer cannot distinguish.
- The post ends with a YAML-style ledger template covering task metadata, attempts, human segments, charges, missing records, cutoff totals, outcome, completion mode and follow-up defects, where nulls mean unmeasured. Before collecting, the author suggests deciding the acceptable time budget, quality bar and tolerance for takeover for the task class.
