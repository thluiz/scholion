---
title: "LLMs and Operator Skill"
date: '2026-12-21T14:34:36+00:00'
category: webclip
summary: 'The author argues that the skill of the person operating an LLM matters as much as the model itself, and that novices and veterans face different risks: illusion of competence and skill erosion.'
tags: ["llm", "agentic-coding", "operator-skill", "software-engineering"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "LLMs and Operator Skill"
    url: "https://www.thepragmaticcto.com/p/llms-and-operator-skill"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/thepragmaticcto-com--llms-and-operator-skill.md"
    kind: repo
---

Allan MacGregor argues that the human operator's role is underestimated: benchmarks and model announcements measure and promise model capability without evaluating whoever operates it. In his view, the person running the coding agent matters as much as the frontier model, if not more. He uses the analogy of a supercar on a track, which performs poorly in the hands of an inexperienced driver, and extends it to a driver who already knows every curve of the circuit.

According to the article, in software the failures of people with little experience can take a long time to surface, because the visible output can look identical while the inside accumulates bad abstractions and security holes. The studies cited indicate that novices produce code that works but understand it less and grow overconfident. For veterans, the risk is erosion of knowledge and context as they move away from creating the code. The author closes with practices for keeping skills sharp.

## Reading notes

- Aider, SWE-bench Verified, HumanEval and MBPP measure model capability and do not evaluate operator skill. The GPT-5.5 and Claude Opus 5.5 and 4.7 announcements talk about messy tasks or unattended overnight runs, and mention users only to ask them to re-tune prompts and harnesses.
- The central analogy is the supercar: without practice and training the driver will wreck the car, as Gene Kim wrote in the DORA 2025 foreword. Two drivers of equal ability still differ if one has run the track many times.
- In a study of 100 students who built three 15-minute apps with the code hidden, computer science test scores tracked app scores, even after controlling for general reasoning.
- Studies of non-expert and beginner programmers point to multiple barriers to completing tasks even with LLM help, and conclude that LLMs do not signal the end of programming.
- In agent-written pull requests on GitHub, core developers more consistently require passing verification before acceptance. No study measures knowledge of the codebase against results with an agent.
- Bugs, security vulnerabilities and performance issues can sit silent until it is too late or until they cause damage. In a study of 54 students, novices submitted code as accurate as experts but with worse comprehension.
- In another study, 20 of 21 students produced a working program. In security tasks, 87% of secure responses required significant edits from users, and people using AI felt more confident in insecure answers. The author calls this an illusion of competence.
- People getting the best results from agents today have deeper knowledge of systems, frameworks and languages. Veterans bring judgement built over projects, failures and on-calls, plus the ability to say no, since LLMs are incentivized to keep working and keep users engaged.
- The risk for veterans is that their skills become eroded and brittle. The METR study, with 246 tasks in repositories the developers had worked on for about five years, found them 19% slower with AI, and slower still where they had high prior task exposure. Nobody has followed the same people for months or years.
- Another group started in the last couple of years working mainly with agents. The author compares them to pilots who rely heavily on autopilot: they keep mechanical skills but lose cognitive ones like navigation and spotting failures. He expects something similar in software, with debugging, understanding complex systems and mental models declining.
- In a study of 30 non-programmers building a 200-line Python application, the best performer got 29% of prompts to work, against about 80% for the best student.
- The author concedes that writing code and defining syntax is the lowest-priority skill to retain. He considers important the ability to understand and reconstruct complex systems, to reason about and communicate the problem and its space, judgement about where to stop, and creativity.
- Suggested practices: own the specification and architecture and be opinionated about them, including the stack and logical organization; write PRDs to articulate the problem, the audience and why the software should exist; and do code reviews, of LLM or human code, giving feedback and pushing back.
- For creativity, the advice is to play and experiment, try building things you would not have dared before, and test different ways of working, such as letting the LLM write the specifications while you handle the code.
