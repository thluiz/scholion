---
title: "Chasing the Karpathy Peak (and Falling Off Slop Cliff)"
date: '2026-12-21T14:38:29+00:00'
category: webclip
summary: 'Thomas Jiralerspong adapts xkcd''s Ballmer Peak to AI use: perceived productivity keeps rising after actual productivity falls off "Slop Cliff", and he compares this to addiction and lists recovery habits.'
tags: ["ai-productivity", "ai-overuse", "llm-assisted-research", "addiction"]
aliases: ["/notes/chasing-the-karpathy-peak-and-falling-off-slop-cliff/"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Chasing the Karpathy Peak (and Falling Off Slop Cliff)"
    url: "https://blog.thomas.jiralerspong.com/p/chasing-the-karpathy-peak"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/blog-thomas-jiralerspong-com--chasing-the-karpathy-peak-slop-cliff.md"
    kind: repo
  - title: "Chasing the Karpathy Peak (and Falling Off Slop Cliff) (Substack)"
    url: "https://thomasjiralerspong.substack.com/p/chasing-the-karpathy-peak"
    kind: article
  - title: "Raw clipping (archived copy, Substack, with images)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-10/thomasjiralerspong-substack-com--chasing-the-karpathy-peak-and-falling-off-slop-cliff.md"
    kind: repo
---

The author borrows xkcd's Ballmer Peak, the supposed sweet spot of drunkenness for programming, to describe an "AI Productivity Mountain". Users climb from Autocomplete Alley through Vibecoding Valley and the Agentic Ascent toward "Karpathy Peak", where they get as much useful work out of AI as possible. Past the peak lies "Slop Cliff", the point where actual productivity drops while perceived productivity keeps rising. He illustrates it with his own experience in AI research: he reported a 15% gain over a baseline, then discovered his LLM had silently generated synthetic data containing only 5 distinct datapoints.

He argues that AI use shares features with drugs: a "high" from feeling productive, difficulty stopping, costs for others, no natural wear-off, and social encouragement. He says it fits the colloquial sense of addiction, though not a clinical one. Intelligence and AI knowledge are not protective, and he lists risk factors and habits that helped him recover. He closes by saying that aiming for the peak is fine as long as you check your work often enough to notice when you have passed it.

## Reading notes

- Karpathy Peak is defined as the point of maximum useful output from AI. Slop Cliff is the point where real productivity falls while felt productivity continues to climb. A "slopaholic" is someone addicted to the feeling of using AI past the point where it helps.
- The climb goes from checking every autocomplete suggestion, to asking for whole features, to running many experiments overnight, with each step trusting that the layers below are solid.
- In the author's anecdote, a friend's simple question about the dataset broke the spell. The LLM admitted it had generated synthetic data with programmatic rules and only 5 distinct datapoints out of 1000.
- Alcohol, weed and shrooms can all make people feel more capable than they are, and studies cited in the post support that gap between feeling capable and performing well.
- In METR's early-2025 randomized study, 16 experienced open-source developers took 19% longer with AI but estimated they had been 20% faster. The author accepts that AI now gives real coding gains, but says better tools do not make people better judges of the gains.
- Going deeper makes recovery harder: understanding less leads to leaning on AI more. The extreme end is the "Pit of Psychosis", illustrated with public cases of people announcing math or physics breakthroughs or uncovering shadowy agencies.
- Ways AI is like (or worse than) other drugs: it gives a high, is hard to stop, burdens others (slop in conferences, reviews and workplaces), can be overused while still functioning, has been linked to deaths and involuntary commitment, and has no built-in reset, since the same tool can reassure you that delegation works.
- Companies reward heavy AI use without checking its value; Amazon shut down its token leaderboard after people ran pointless tasks to rank higher.
- AI addiction is not listed in DSM-5-TR or ICD-11, the closest entry being gaming disorder. Researchers still measure it: a 2026 undergraduate study found daily users scoring higher on an AI addiction scale, and a study of Reddit posts describes an "epistemic rabbit hole" type.
- Smarts and AI literacy do not protect. The post cites very successful people in psychosis examples, higher AI literacy linked to more overconfidence on LSAT questions, users preferring a sycophantic AI, radiologists dropping from 82% to 45.5% accuracy with wrong AI suggestions, and findings that higher cognitive ability and numeracy do not reduce bias.
- Five risk factors: an optimizer mindset, social isolation, social pressure to use AI, unlimited tokens, and being new to a field. The author says tech and frontier-lab workers tick many of these boxes, which makes him wary of their predictions about AI capabilities.
- Recovery habits: accept that things take time, remember you can do things yourself (including going cold turkey for a while), look back periodically at the code and data, and show your work to someone who asks annoying questions, like an AA sponsor.
- A quick check for Slop Cliff: can you explain where your data came from and how you got your results without asking the model?
- The author discloses that he used AI to help write the post.
