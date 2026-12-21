---
title: "Weight-Space Programming builds neural networks like a 1990s researcher"
date: '2026-12-21T14:29:17+00:00'
category: webclip
summary: 'Writing a CNN''s weights from scratch, Claude Fable 5.2 reaches about 90% on MNIST with hand-built 1990s-style features, and Astra''s Go network turns out to be a rule-based program compiled into weights.'
tags: ["weight-space-programming", "llm-descent", "image-classification", "classical-ai"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Weight-Space Programming builds neural networks like a 1990s researcher"
    url: "https://notesbylex.com/weight-space-programming-1990s.html"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/notesbylex-com--weight-space-programming-builds-networks-like-1990s-research.md"
    kind: repo
---

The author runs his own weight-writing experiment on MNIST, following up on the original Weight-Space Programming post, where frontier LLMs read, write and edit neural network weights. Claude Fable 5.2 must set all 5,994 weights of a fixed CNN with no fitting, regression or search, working over up to 50 steps and seeing only training loss, accuracy and a confusion matrix after each one. Three runs all descend for the full 50 steps and land around 90% on the held-out test set, close to Adam after 50 gradient steps. Looking closely at what the model builds, the author finds a 1990s computer-vision pipeline: hand-drawn templates, naive Bayes-style scoring, loop and corner detectors, and classifiers rebuilt from measured rates.

The same lens applied to the Go network from the original article shows a rule-based Go program compiled into weights. On a harder task, cats vs dogs, the hand-crafted approach tops out at 61.6%, below what Adam reaches with 5,000 steps. The author concludes that the models are chaining together known hand-designed techniques more than writing in weight-space as such.

## Reading notes

- Setup: a fixed CNN with 5,994 weights, a sandbox limited to NumPy, SciPy and math, up to 50 steps, and feedback made of training loss, accuracy and a confusion matrix. The 10,000 official test images are never shown, and the network with the lowest training loss gives the final score.
- Results: three Fable 5.2 runs score 91.3%, 88.3% and 91.2% on the test set, still improving when the 50 steps run out. Opus 5.5 does worse and never passes 74%.
- LeCun et al. (1998) described the pre-deep-learning approach as a fixed, often hand-crafted feature extractor plus a trainable classifier, and Claude takes on that same task. All three runs use hand-drawn digit templates, log-odds scoring and loop or corner detectors, though the order of techniques differs.
- Run 1 begins with line detectors at four angles, related to the Sobel filter, plus hand-drawn digit templates turned into final-layer weights. This is template matching with naive Bayes-style scoring and reaches 71%, then 77% after redrawing the digits the confusion matrix flags.
- At step 4 the model stops classifying and relabels the output layer so the confusion matrix works like a unit test of the loop detector. The author calls this a bit like cheating that still obeys the rules, and the test set stays untouched.
- Corner detectors become features of their own. After guessing their weights stalls near 81%, three measurement steps set the weights from data, and accuracy reaches 83% by step 18.
- From step 19 on, the convolution layers stay fixed and every change happens in the final layer. Measuring stroke features lifts accuracy from 83% to 88% at step 24.
- At step 31 the hand-drawn templates are dropped and the classifier is rebuilt from measured rates, a naive Bayes-style classifier fitted by hand through the confusion matrix. It reaches 89%, then 90% after tuning global settings.
- The last ten steps rescale groups of final-layer weights to calibrate trust and confidence. The run finishes at 91.3%, level with Adam after 50 steps, though Adam sees 3,200 images in total while Claude scores all 10,000 each step.
- Opus 5.5 uses a similar toolbox but measures less and guesses more than Fable. Extra feedback such as example digits made little difference.
- On Dogs vs. Cats at 64x64 with a 24,898-weight CNN, the ear and nose detectors fail. The best network relies on photo properties (green, texture, vertical edges) and scores 61.6%. That beats 500 steps of Adam (55%) but falls short of Adam at 5,000 steps (74%), and the run cost $8.08 for 17 steps.
- Go: Astra was given a 9x9 fully connected network with 1.48M zero-valued parameters and built a policy that beat PPO-trained networks. The author, who says he knows little about Go and consulted Opus 5.5, reads its description as a classical rule-based design: liberties, atari, captures, eyes, ko and influence.
- The 1.48M weights sit behind a config of 26 hand-set numbers compiled by a design script, layer by layer. Practice-game improvement came from nudging those numbers and adding five rules, such as a ko-repetition penalty, the play-diagnose-add-a-rule loop of classical Go programs.
- Conclusion: in MNIST and Go the models combine classical techniques guided by careful measurement. Cats vs dogs shows the limits of hand-crafted features, so the models appear to be chaining hand-designed techniques rather than writing in weight-space in a new way.
