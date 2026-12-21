---
title: "You have to be disagreeable to use AI well"
date: '2026-12-21T14:28:57+00:00'
category: webclip
summary: 'Sean Goedecke argues that using LLMs well takes ego and willpower: delegate aggressively, but reject most suggestions, since the models are smart yet untrustworthy and hold values you don''t share.'
tags: ["ai-tools", "llm", "ego", "writing"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "You have to be disagreeable to use AI well"
    url: "https://www.seangoedecke.com/you-have-to-be-disagreeable-to-use-ai-well/"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/seangoedecke-com--you-have-to-be-disagreeable-to-use-ai-well.md"
    kind: repo
---

Sean Goedecke compares LLMs to the palantir from The Lord of the Rings. Using one well depends on willpower rather than intelligence: Saruman and Denethor were brilliant and were broken by it, while Aragorn succeeded because he could resist trusting it. Models know more facts than any person and sound authoritative on any topic, but they cannot be trusted, so effective use means constantly disagreeing with them. That takes a kind of unreasonable confidence, which he calls ego.

He applies the idea to coding and to writing. He runs his blog posts through several LLMs before publishing and almost always rejects part of their advice. His rule of thumb is to accept no more than half of an agent's suggestions, and he argues that the user, not the model, bears accountability for the work. In an edit, he clarifies that disagreeing means briefly declining suggestions, not berating or arguing with the model.

## Reading notes

- The palantir analogy: Saruman and Denethor were great minds yet saw only what Sauron wanted them to see, while Aragorn used it successfully through his ability to resist trusting it.
- LLMs are smarter than most people in many areas and know more facts than any human, but they cannot be trusted, so the user must keep disagreeing with them.
- Disagreeing with someone more knowledgeable requires sustained, unreasonable confidence, which the author calls ego.
- The anecdote of logician Graham Priest: he interrupted seminars with basic questions, convinced that if he was confused the speaker had explained badly and the rest of the audience was confused too.
- In practice this means telling a model to come back with something simpler when it offers a thousand-line diff, or picking only a few of ten suggestions, even when a suggestion looks smart and you don't fully understand it.
- Models can flood you with more smart-looking suggestions than you can ever interpret, and unless you can dismiss them offhand you end up trusting them blindly.
- Blind trust is dangerous because the models have technical values you do not share. The typical failure is looping on a diff with "how could you improve this?" until it becomes an unmergeable mess, full of fallbacks, mutexes and repeated data checks.
- Mistrust alone is not the answer. Value comes from agency, meaning handing off more and more tasks to the models, so the core skill combines delegating to the model and then not simply approving whatever it proposes.
- For writing, the author feeds every post through several LLMs. They catch typos, math errors and misplaced references, and once convinced him to scrap a draft arguing that prediction markets should permit insider trading.
- About 80% of his posts have at least one point the models urged him to change, usually a claim they find too strong or a key point they find uninteresting. They sometimes push a footnote as the post's "real idea" and keep repeating it in later messages.
- He sticks to his own sense of what he likes even if that means ignoring around 90% of the advice from his review tool. For coding he rejects closer to 50%.
- General rule: accepting more than half of an agent's suggestions is a warning sign that your will is slipping.
- The user has skin in the game and answers to peers, bosses and users, so what matters is whether the user is happy with the solution, not the AI.
- Edit after Hacker News comments: he does not mean arguing with the model or scolding it for mistakes, which he considers a bad idea, but rejecting most suggestions with a short note such as "I don't like 1 or 3, do 2".
