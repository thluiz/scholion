---
url: "https://www.thepragmaticcto.com/p/llms-and-operator-skill"
captured_at: "2026-12-21T14:34:36+00:00"
title: "LLMs and Operator Skill"
domain: "thepragmaticcto-com"
---

In a previous article, I argued that we greatly underestimate how important the role of the human operator is in guiding and controlling the LLM's output.

A lot has been said about the models themselves getting better and more capable but very little is discussed about the person using those models.

When we talk about benchmarks and measurements, we are almost always measuring the model's capability. Take a few examples:

*   [the Aider leaderboard](https://aider.chat/docs/leaderboards/) measures a model's ability to edit code "successfully without human intervention".
    
*   [SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/), 93 developers screened the tasks, but none of them operates the model.
    
*   [HumanEval](https://github.com/openai/human-eval) measures the model's ability to solve programming problems, but the human operator's skill is not evaluated.
    
*   [MBPP](https://github.com/google-research/google-research/tree/master/mbpp) measures the model's ability to generate correct Python code for programming problems, but again, the human operator's skill is not evaluated.
    

Same happens when a new model is announced for example, [GPT-5.5](https://openai.com/index/introducing-gpt-5-5/) says "Instead of carefully managing every step, you can give GPT-5.5 a messy, multi-part task", [Claude Opus 5.5](https://www.anthropic.com/news/claude-opus-5-5) quotes a customer saying "let it run overnight, unattended." and [Claude Opus 4.7](https://www.anthropic.com/news/claude-opus-4-7) only mentions the users in the context of cleaning up things for their models; aka "Users should re-tune their prompts and harnesses accordingly."

It's all about the promise of the better tool, but in my opinion we are at the point where the person operating the LLM/Agentic coder matters just as much, if not more, than the specific frontier model running.

A good parallel to compare is super cars and tracks, a super car in the hands of a novice or inexperienced driver won't be able [to give the same performance](https://eprints.whiterose.ac.uk/id/eprint/96995/14/WRRO_96995.pdf), and could be pretty dangerous.

Let's extend the analogy a bit; two drivers, roughly the same ability and experience, but one of them has been running on the same race track multiple times. He knows the curves, the pitfalls, the traps and tricks of that track, and can navigate it.

It's the same thing with generative AI and computer science knowledge, the operator skills can greatly affect the quality, correctness, and maintainability of the output.

I don't need to lean too hard on this analogy, Gene Kim has already used the car analogy in [the DORA 2025 foreword](https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf): "Without practice and training, you will undoubtedly wreck the car."

There are already some studies exploring this idea:

*   [100 students](https://arxiv.org/html/2603.14133v1) built three 15-minute apps by prompting a single model with the code hidden; their computer science test score went with their app score, and it held after controlling for general reasoning.
    
*   [Non-Expert Programmers in the Generative AI Future](https://par.nsf.gov/biblio/10525385) non-experts were given four similar problems, and found multiple barriers for non-experts to successfully complete them. Even with the help of Large Language Models.
    
*   [How Beginning Programmers and Code LLMs (Mis)read Each Other](https://arxiv.org/html/2401.15232) another similar study this time with beginner coders, concluded that LLMs do not signal the "end of programming", and highlighted multiple ways in which Agentic coding still remains inaccessible to non-experts.
    

The nearest thing to the track is on [agent-written pull requests on GitHub](https://arxiv.org/abs/2601.20106), core developers "more consistently require passing verification before acceptance". No study measures knowledge of the codebase against results with an agent.

Now, in the super car analogy, the non-expert will eventually either break the car or crash it, making the gap still tangible and obvious, in software development often the failures and mistakes that might come from that lack of expertise can take a long time to be noticed.

Bad abstractions, bugs, security vulnerabilities, and performance issues can all sit silent until it is too late to easily fix them or until they cause significant damage.

This is what I care about, in software engineering the output (website, application, etc) can look the same while internally it may be a spaghetti mess riddled with bad abstractions and security issues.

And I'm not just being pessimistic, in [a sample of 54 CS students](https://arxiv.org/html/2607.26375v1) doing a small web task, students "novices submit code as accurate as experts but have worse comprehension" when using a coding agent.

In [a similar study with 21 students](https://arxiv.org/html/2405.17739v1) in an introductory course, 20 out of 21 produced a working program. The same happened when working [on security tasks](https://arxiv.org/pdf/2211.03622). "87% of secure responses required significant edits from users", and people with AI assistance felt more confident in insecure answers.

Meaning that in a lot of cases LLMs give non-experts the "illusion of competence". Now this is not to say that non-experts cannot create working software or correct solutions with the help of AI; but it requires a careful and intentional approach to their use.

Ok so far we talked a lot about non-experts, and novices, and the limitations they run into when working with agentic coding tools, but what about the experienced developers, the more seasoned operators, can they leverage these tools without issue?

We can say that people who are getting the best results from agents today are the ones with deeper knowledge of the systems, frameworks, languages, etc. it doesn't mean they don't face their own set of challenges.

There are two main things that experienced developers can bring to the table:

*   Judgement, over the course of many projects, many failures, and on-calls; we develop an understanding of what works, and where the "hidden dragons" lie. We often joke that we have battle scars but at the end of the day, it is hard-earned knowledge that is not part of any LLM's training data.
    
*   The ability to say no, knowing when to stop and push back is a skill of its own. LLMs are incentivized to keep working, to keep you as the user engaged, and maximize engagement (aka more tokens spent).
    

If we take into account this behaviour of LLMs always pushing to do more, many of the issues that people have with agentic coding make sense, and it also explains why non-experts eventually dig themselves into a hole following the LLM's guidance.

The real problem that experienced developers will face in the not too distant future, is their skills and knowledge getting eroded and becoming brittle; even in the best of workflows right now, software developers are increasingly being removed from the creation process and losing important bits of context.

The following quote might become increasingly relevant as developers rely more on agents:

> Even experienced developers who have worked with agentic coding on the same application for years might lack the right level of understanding.

The data currently available is fairly limited, the best study right now is [METR](https://arxiv.org/abs/2507.09089) which had experienced developers do 246 tasks in their own repositories, repositories they had worked on for about five years, and found they were 19% slower with AI, and "slowed down more" where they had "high prior task exposure".

As of the date of this article, nobody has followed the same people for months or years; so we really don't know the real loss and atrophy of their knowledge and skills over time.

There is another group of developers to consider, those who started in the last couple years and that have primarily worked with agents. This group is building knowledge and expertise in a completely different way than previous generations.

I guess the equivalent would be new drivers who primarily use the autopilot features on their Tesla, relying on the car to make most of the driving for them. An even better example is a [study done on the retention of manual flying skills](https://gwern.net/doc/technology/2014-casner.pdf) by pilots who primarily used autopilot.

In that study, pilots retained most of the manual flying skills, however there was a noticeable decline in their ability to do the thinking part of manual flying things like navigation, spotting failures. So while pilots retained the mechanical skills, their cognitive skills greatly deteriorated.

Personally, I think we are headed into that direction with software development industry as well, we will see developers retaining the more mechanical skills like typing and basic code manipulation, while the ability to debug, understand complex systems, and build mental model continue to deteriorate.

For novices, not knowing the domain at all and not building even the most basic skills will create significant problems in the future. In [a study with 30 non-programmers](https://par.nsf.gov/biblio/10525385) building a 200-line Python application, the best performer got 29% of his prompts to work. The best student in the same task got about 80%.

So now, regardless if you are a novice developer just getting started, or a seasoned veteran with tons of experience; the problem we face is the same; the continuous development and maintenance of our skills, expertise and experience; and how can we achieve this while working alongside agents.

Let me say this first, these tools and the way they are changing our workflows, is novel and unprecedented, no one has really complete answers or full understanding of the long-term implications yet.

That said, there are things today that you can do to ensure your skills and knowledge continue to develop. Personally, I have conceded on the ability and role of them writing code and defining syntax; for me that's the lowest priority skill to retain.

[Share](https://www.thepragmaticcto.com/p/llms-and-operator-skill?utm_source=substack&utm_medium=email&utm_content=share&action=share)

What I consider important are:

*   The ability to understand, break down and reconstruct a complex system(s).
    
*   The ability to reason and communicate a problem and the problem space, a.k.a what are we trying to solve and why.
    
*   Judgement, learning where to stop the work, where to spend effort and what details are unimportant.
    
*   Creativity, even at the frontier models, lack the ability to be truly novel and creative; humans need to retain and cultivate this skill.
    

You can keep most of these skills sharp by:

*   Owning the specification creation, the architecture design and being opinionated about decisions made. For example, I will dictate the technology stack, the architecture I want to use and the logical organization and flow of the application.
    
*   Write PRD (Product Requirement Documents) as a way to force you to clearly articulate the problem, who are solving it for and why this piece of software needs to exist in the first place.
    
*   For judgement nothing beats code reviews, doesn't matter if it is the LLM's or another developer's code, spend time reading code, provide feedback and push back if things are not right.
    

Finally, I did mention creativity as an important skill; for that one the only practical advice I can give you is to PLAY, for better or worse AI is here to stay and is undoubtedly changing a lot of facets of society and our industry; at the same time we are also gaining incredible new tools, go and experiment, be ambitious and try building things you wouldn't dare before; try completely different ways of working (let the LLM write the specifications and defer the coding to you)

#### Subscribe to The Pragmatic CTO

By Allan MacGregor 🇨🇦 · Launched 2 years ago

Hard-won lessons on scaling teams and technology from a CTO who's made the mistakes so you don't have to.
