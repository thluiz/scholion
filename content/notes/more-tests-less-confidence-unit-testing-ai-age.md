---
title: "More Tests, Less Confidence: Unit Testing in the AI Age"
date: '2026-12-21T14:36:35+00:00'
category: webclip
summary: 'The author argues that AI-generated unit tests and high coverage numbers give false confidence, and proposes component tests plus stricter agent instructions as a better default.'
tags: ["unit-testing", "ai-generated-tests", "component-testing", "code-coverage"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "More Tests, Less Confidence: Unit Testing in the AI Age"
    url: "https://dev.to/gramli/more-tests-less-confidence-unit-testing-in-the-ai-age-40gp"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/dev-to--more-tests-less-confidence-unit-testing-ai-age.md"
    kind: repo
---

The author questions whether it still makes sense to produce as many unit tests as AI now lets us generate. He keeps unit tests for isolated algorithms, extension methods, isolated business rules and bug regressions, but says coverage percentages say little about how well an application is tested. He observes AI agents changing the application algorithm when generated tests fail, and stacking messy code on messy code while iterating.

He proposes shifting the focus to business behavior and testing at the component level, where real internal classes collaborate and only external dependencies are replaced with test doubles. He closes with a set of rules for agent instruction files such as AGENTS.md, centered on never changing application code just to make generated tests pass.

## Reading notes

- Generating tests is now cheap, but reviewing and maintaining them is not getting cheaper at the same rate, which adds review overhead, maintenance cost and codebase complexity.
- Testing implementation details is an old habit, not something AI introduced. It is justified when the detail matters, as with verifying that a payment gateway is charged exactly once, but not for call counts or "no other calls" checks without business significance.
- With thousands of tests tied to implementation details, a refactor that leaves business behavior unchanged forces AI to rewrite many of them, and someone still has to review those changes.
- A 100% coverage figure on a dashboard such as SonarQube does not make the team more confident. Treating a coverage percentage as the goal leads to needless implementation tests, weak assertions and cases that ignore business requirements.
- In the shipping example, the requirement says $100 or more gets free shipping, but the code uses a strict greater-than. Tests generated from the existing implementation assert a $10 fee at exactly $100, so they protect the bug and would fail once it is fixed.
- Unit tests remain a good fit for isolated algorithms, extension methods and complex calculations, as in the bank account number formatting example, which is simple, readable and fast.
- Component tests are presented as the best default for business scenarios. They use real internal classes with mocked external dependencies, assert on the outcome (a paid order saved with the right total) and ignore how often the validator or discount calculator is called. Rejected payments, invalid orders and other discount rules would still need their own scenarios.
- Integration tests are still needed to verify real interaction with a database, message broker or external API, but business rules that a component test can check reliably should not move to this level, except when much of the logic lives in the database.
- End-to-end tests are best kept for critical or frequently used workflows, since they are costly to run, maintain and debug, and AI does not remove the complexity of their environment.
- Suggested agent rules: prioritize observable behavior, avoid unnecessary call verification and internal mocking, prefer component tests, cover meaningful edge cases rather than every input combination, add regression tests for newly found bugs, and write isolated unit tests for algorithms, extension methods and low-dependency business rules.
- Agents should derive expected outcomes from business requirements or documented behavior rather than only from the current implementation, and report ambiguities.
- If a generated test fails, the agent should first check the test itself. A suspected application bug should be reported, not fixed without explicit approval from the developer.
- The conclusion is that knowing what to test remains an engineering problem, and the opportunity lies in being more selective about which tests get generated.
