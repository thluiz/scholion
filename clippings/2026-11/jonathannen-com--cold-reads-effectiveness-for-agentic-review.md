---
url: "https://jonathannen.com/cold-cases/"
captured_at: "2026-11-30T17:13:30+00:00"
title: "How effective are Cold Reads for Agentic Review?"
domain: "jonathannen-com"
---

In a previous post I mentioned the [cold read](https://jonathannen.com/cold-read/) approach for agents. In this mode we (a) pass the diff and the codebase to an empty agent and get it to describe the change, and (b) have a separate judge compare the original full change with the cold read. This triangulation is one of the assessment measures I’ve started to rely on more and more.

I compiled the data for cold reads over 1,894 recent PRs. In 15% of them, the cold read identified a gap that was relevant for the reviewer. That rate fell from 33% in September to 8% in November.

For our cold read, the judge gives a grade A through F. The grade measures how well the change (description, diff, and history) agrees with the interpretation of the diff. For an “A” I can rely more on the description. Anything C or below likely requires intervention. Anything that isn’t an A is not eligible for automerge, although this is not the only input to that assessment.

Of the 1,894, 73.5% graded A, 11.4% B and 14.3% C, with 13 D's and 3 F's.

Size is the strongest pattern. At 10 changed lines or fewer, 2.4% graded C or worse. Over 1,000 lines it was 39.5%. Features were the worst kind of change at 29.6% (bug fixes 14%, refactors 11.6%, docs 8.2%). Of the 61 feature PRs over 1,000 lines, 6 graded A. Longer descriptions didn't grade better.

 ![Hand-drawn bar chart of the share of PRs graded C or worse by changed lines: 2.4% at 10 or fewer, 5.9% at 11 to 50, 18% at 51 to 200, 29% at 201 to 1,000 and 39.5% over 1,000, with a dashed line marking the 15% overall rate.](https://jonathannen.com/images/2026-11-27-cold-cases-size-light.png)

Most of the gaps were omissions. Of the discrepancies that mattered, 242 were things the diff does that the description doesn't mention, 97 were contradictions, and only 21 were claims with nothing in the diff behind them. That's the opposite emphasis from the study I cited last time[\[1\]](#fn1). Our agent rarely claims work it didn't do. However, it can do more than it described.

The same few shapes kept turning up:

*   The description and associated assets were written for an earlier interim state and not resolved by updates. Two of the three F's were this case[\[2\]](#fn2).
*   Extra changes ride along, or an edit to shared code that does not consider the totality of other consumers.
*   Failure paths, edge cases and side effects get left out.
*   When "always", "never" and "every" show up, it's rarely the case.
*   A "no behavior change" can easily be contradicted by zooming out.
*   A guard is enforced only in the UI.

The rate fell every month. C or worse was 33% of PRs in September, 15% in October and 8% in November. PRs got smaller over those months too (the median went from 106 changed lines to 37), and with the size mix held constant it's 28%, 13% and 10%.

 ![Hand-drawn bar chart of the share of PRs graded C or worse by month: 33% in September, 15% in October and 8% in November, with a dashed line marking the 15% overall rate.](https://jonathannen.com/images/2026-11-27-cold-cases-months-light.png)

Why? Because the cold read was providing a feedback loop. When a PR got stuck, we investigated and corrected the sequence that ended up there. It’s possible to get a feedback loop through other means: e.g. rollbacks or testing. However, the cold read is one of the _shortest_ loops. And for loop engineering a short loop is worth a lot.
