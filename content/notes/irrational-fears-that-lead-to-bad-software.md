---
title: "Don’t be scared! 7 irrational fears that lead to bad software and architecture"
date: '2022-07-13T09:43:01-03:00'
category: webclip
summary: 'Article lists seven common fears in agile software development and shows how each one distorts architecture and decisions, harming progress, value and team alignment.'
tags: ["software-architecture", "agile-development", "team-dynamics"]
has_commentary: false
generated_by: "openai/gpt-5.1"
sources:
  - title: "Don’t be scared! 7 irrational fears that lead to bad software and architecture | by Bruno Rothgiesser | Jul, 2022 | Level Up Coding"
    url: "https://levelup.gitconnected.com/dont-be-scared-7-irrational-fears-that-lead-to-bad-software-with-wrong-architectures-14a9341f160e"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2022-07/levelup-gitconnected-com--irrational-fears-that-lead-to-bad-software.md"
    kind: repo
---

The article argues that software and architecture decisions, though intellectual, are heavily influenced by human fears. It outlines seven specific fears and explains how each one leads to harmful patterns in agile product development, from overengineering and analysis paralysis to lack of guidance and weak buy-in. Rather than prescribing fixes in detail, the author aims to prompt reflection about how these fears affect products and teams.

## Reading notes

- The author highlights that software and architecture, despite being intellectual work, are shaped by human emotions such as anxiety and fear.
- The article is structured around seven fears, each presented as a "fear → effect" pattern that links an emotional driver to a negative outcome.
- Fear of imperfection pushes people to overengineer, trying to avoid criticism or failure and aiming for an impeccable product.
- This fear of imperfection leads to unjustified complexity, such as excessive high-availability setups like cross-region failover without real need at the current product stage.
- It also shows up as premature performance optimizations, like adding caching before evidence that real-world usage requires it or before confirming its priority over other work.
- In buy-versus-build choices, fear of imperfection can favor buying feature-heavy products even when a simpler, cheaper in-house build would suffice.
- The author stresses that overengineering is always detrimental because it diverts effort from delivering real product value.
- Fear of making mistakes conflicts with agile principles, since agile development accepts mistakes that can be iterated away from as products evolve.
- When teams try to avoid mistakes at all costs, they fall into analysis paralysis, endlessly comparing options and doing unnecessary proofs of concept instead of progressing.
- This analysis paralysis is described as a mistake itself, one from which the team may struggle to recover.
- Fear of estimation comes from a desire for precision and concern about being blamed for wrong estimates, whether under- or overestimates.
- Without effort estimates, teams lose the ability to assess feasibility or judge whether desired outcomes justify the required effort.
- The author notes that methods like T-shirt sizing or story points help teams gauge how much energy a solution will consume, especially when comparing alternatives.
- He emphasizes that teams need an estimate more informative than an undefined range between zero and infinity when thinking about implementation duration.
- Fear of not knowing enough, particularly about requirements, is highlighted as very harmful in agile product development.
- Truly agile teams intentionally avoid defining every detail upfront and instead shape the product iteratively using customer feedback from each release.
- When teams fear incomplete requirements, they become paralysed and fail to use the overarching product vision to derive a technology vision.
- The technology vision is described as a north star architecture that guides implementation across product iterations.
- There are usually multiple design options in a cross-functional team, and hearing diverse perspectives from architects, product managers, designers, and engineers is considered beneficial.
- Fear of disagreement can push teams to chase full consensus, which is often unattainable and leads to inaction that harms agile development.
- The author suggests that teams need to be able to agree to disagree and then disagree and commit, prioritizing action over consensus.
- Fear of not convincing shows up when architects or technical leads worry excessively about how others will react to their proposed solutions.
- Under this fear, people may create overly detailed explanations and long slide decks that are disproportionate to the problem’s complexity.
- While they refine these materials, the rest of the team waits for practical guidance on how to proceed.
- In that situation, the lack of timely guidance itself becomes evidence that the architect or lead has not served the team well.
- The article distinguishes fear of public speaking from fear of speaking about a technology solution with a team or organization.
- Relying only on slides, diagrams, and documentation is portrayed as insufficient; verbal communication and discussion are usually essential.
- Sponsors and implementors need opportunities to hear and discuss the solution so they understand and can influence it.
- Verbal explanation and debate help everyone grasp the reasons behind architectural choices, which supports alignment and commitment.
- The author explicitly states that the article does not aim to deeply explain how to counter these fears in architecture or design approaches.
- Instead, the goal is to list the fears and their negative impact so that readers reflect on how they and their teams might address them.
- He assumes readers share common human fears and encourages them to examine how those fears influence their work.
- The closing message invites readers to face their fears, free themselves from them, and experience the benefits for themselves, their teams, and their products.
