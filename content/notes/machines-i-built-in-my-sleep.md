---
title: "Machines I Built in My Sleep"
date: '2026-12-26T14:54:35+00:00'
category: webclip
summary: 'Mollick shows what Claude Opus 5.6 built with little direction: a film, a game, a research paper and a map of AI job performance. He argues expertise and taste still decide quality.'
tags: ["ai-agents", "expertise", "jagged-frontier", "vibe-coding"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Machines I Built in My Sleep"
    url: "https://www.oneusefulthing.org/p/machines-i-built-in-my-sleep"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/oneusefulthing-org--machines-i-built-in-my-sleep.md"
    kind: repo
---

Ethan Mollick walks through projects he gave to Claude Opus 5.6, GPT-6.3 Astra and Gemini 4 Carbon over about a week, moving from playful to work-related. Several were left running overnight with a one-line prompt, and he asks readers to watch how many choices the AI made without being told. The examples include a working language model built from virtual gears, a 49-minute film made entirely from code, a game that changes its rules by era and genre, an economics paper built on UK company records, and a course platform for his entrepreneurship classes.

The largest project asked AI agents to attempt and grade thousands of computer-based tasks from O*NET, producing a map of the jagged frontier. Mollick reads the results as good news for people with expertise and a problem for people still acquiring it, since much expertise comes from the work AI now does. He also notes that AI is getting better at the reviewing and guiding he currently provides, and that which decisions stay with people should be chosen deliberately. He closes by suggesting readers try an ambitious project in a field they know well.

## Reading notes

- A video of typing on a bare countertop was given to GPT-6.3 Astra, which worked out the text correctly on the first try and animated the letters onto the video. Mollick links this to both useful and surveillance-related applications, and to how much judgment models now exercise in reaching a goal.
- Google, OpenAI and Anthropic each released a new model in the past six weeks, and all three say AI is helping build the next AI. Mollick describes capability as climbing a steep exponential curve.
- Asked to build an elaborate working machine with almost no direction, Opus 5.6 skipped the suggested parody overnight. It produced a language model out of virtual gears, pulleys and string that knows 24 words and can say whether tea is hot. The AI also wrote, animated and scored a 12-minute explanatory film, with the visuals made entirely from code.
- For *The Call of Cthulhu*, the AI produced a 49-minute film from 87,000 lines of code. It simulated elm tree growth, erosion by rain, falling cloth and a pen that needs re-inking, and computed the sound effects, with one splash made of 200,000 bubbles. It chose never to show a face because it judged faces too hard in code, and it rendered the monster as scratches in simulated film. Mollick likes some of these decisions and dislikes others.
- Given a request for a game combining history and genre, Opus 5.6 proposed eleven ideas and picked one. About three and a half hours later it had produced Times Table, where changing the year and genre changes the rules, such as a 1978 setting without color letting any key open a lock. Mollick gave feedback, but design, graphics, levels and playtesting were mostly the AI's. Simon Willison reports a comparable case in [[october-inflection-point-vibe-game-development|browser games vibe coded with Claude Opus 5.5]].
- Mollick calls these toys with flaws, but says that applying expertise now matters more than doing lots of work in getting from partial to complete. A game designer or filmmaker could push the results much further, perhaps mostly by directing the AI.
- A one-line prompt on the entrepreneurship "horse versus jockey" question led the AI to use UK public records. It downloaded about 245GB of company accounts, linked 8.7 million owners to 11.1 million companies and wrote its own analysis code. After GPT-6.3 Astra reviewed the paper and Claude answered, errors were fixed. The finding is that the founder matters most at formation, and the early impact shapes the business after the founder leaves. Mollick asks how academia will absorb a flood of AI-written papers.
- From a rambling transcript, Claude built a full replacement for the university learning management system. Citing regulation and policy on student records, Mollick had it build a second site that handles only student projects and leaves sensitive data to Canvas. That site discusses projects with each student weekly, plays a practice customer, gives feedback on drafts without writing them, and summarizes what all 72 students in each of his three classes submitted. It also forms small presentation groups and prompts writers to sharpen vague comments. He has not yet taught with it.
- Personal agents (Muse, Duet, Dot, Grok Bot, Gemini Assistant) have spotted a family member's medical issues, found errors in a tax filing and saved him money through customer service contacts. He promises more on these in the new year.
- To map the jagged frontier, Claude took every O*NET occupation and had agents attempt 5,327 keyboard-and-mouse tasks across 806 occupations, with invented assignments, other agents grading, and others estimating time savings. Mollick steered it as he would a grad student, and Opus produced the map and a 125-page paper. This goes past prior work that counted exposed jobs or [[as-40-profissoes-mais-impactadas-pela-ia|what people ask chatbots to do]], which says nothing about quality, and past GDPval, which covers 44 tasks at 109 minutes per review.
- On ordinary requests, 52% of Opus 5.6's output was ready to use and another 33% needed half an hour or less of human work. On the hardest versions, with complications hidden in files, only 11% was ready. Judges from OpenAI, Meta and DeepSeek were stricter, at 42% and 8%.
- Of 25 O*NET tasks for business professors, the AI tried nine and four were ready to use, including writing homework, keeping grade records, ordering a textbook and building a course website. For a complex grant proposal, the AI estimated 62 hours of human work and took 17 minutes. Mollick agrees with the judges that it would still need a few hours of his time, saving well over a week.
- Mollick lists the benchmark's limits: the assignments are fictional, the AI judged its own work with only spot checks from him, and it covers just the 28% of job tasks done entirely at a computer. Even strong results would need his expertise to match his goals and taste.
- Expertise often comes from doing the work AI now does, so companies that hand it over to save money could run short of experts later. This ties to open questions about how newcomers build skill, as in [[the-next-two-years-of-software-engineering|Addy Osmani's piece on software engineering]]. Mollick hopes to explore AI-assisted expertise building in his class.
- Experts are not safe either, because spotting where AI work needs help is also a task AI is improving at. When other AIs reviewed and revised a subsample of the hardest assignments, the ready-to-use share rose from 13% to 35% with no human involved. He argues that leaders and policymakers should decide on purpose which decisions people keep responsibility for, rather than finding out they decided it by cutting costs.
- His advice for the holidays is to pick a challenge you know well enough to judge, ask a top model for the whole thing, and spend your time fixing and correcting, with voice mode useful for that. Paying attention to the AI's choices, he says, shows where AI stands better than reading about it.
- In a footnote, he says he takes no money from any lab and pays for his own accounts but is not charged for tokens when testing models. He estimates Times Table would have cost $1,900 in API fees and *Call of Cthulhu* about $4,000, or two weeks of the $200 Claude Ultra plan limits.

## Related notes

- [The Organizational AI Gap](/notes/the-organizational-ai-gap/)
- [The Impossible Backhand](/notes/the-impossible-backhand/)
