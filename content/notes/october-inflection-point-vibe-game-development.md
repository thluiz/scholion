---
title: "The October inflection point for vibe game development"
date: '2026-12-21T14:02:51+00:00'
category: webclip
summary: 'Simon Willison argues that Claude Opus 5.5 made vibe coding fun games feasible, showing four browser games built with little guidance and urging readers to try it.'
tags: ["vibe-coding", "game-development", "ai-agents", "claude"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "The October inflection point for vibe game development"
    url: "https://simonwillison.net/2026/Oct/28/vibe-game-development/"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/simonwillison-net--october-inflection-point-vibe-game-development.md"
    kind: repo
---

Simon Willison argues that October 2026 is a new inflection point for coding agents, this time for vibe coding computer games. He credits Claude Opus 5.5 with improvements in 3D modeling, music generation and game design. Earlier models could produce something that looked like a game, but getting one that was fun to play was the hard part, and a prompt asking Opus 5.5 to make a game "a LOT more fun" worked. In recent weeks he vibe coded four games he enjoyed, without reading any of the code, and he met other people at Foo Camp with similar experiences. He thinks GPT-6 Astra is not quite at the same level of fun yet.

The four projects, all HTML and JavaScript running in the browser, are Tree Appreciator, Emberwick, Battle Drones and Pumpkin Farmer (Quarter Sun Cove). He also addresses the objection that such games combine AI-generated art, music, writing and code, and argues that the real opportunity is games that would not exist without these tools. He ends by encouraging readers to build one, starting from a simple three.js prompt.

## Reading notes

- Opus 5.5 shows meaningful gains in 3D modeling, music generation and game design. The game design gain matters most because the old obstacle was a game that is actually fun, not just one that looks like a game.
- Tree Appreciator is a spot-the-difference game about two algorithmically generated trees. It came from a single prompt in the regular Claude chat interface, with no follow-up, and includes a "herbarium" of completed trees.
- Emberwick began as a three.js top-down fantasy RPG engine prototype in Claude chat. Prompts then added varied terrain, basements and tunnels, a cave with a sleeping troll, and finally a request to make it a real game with a non-cliché plot and a magic system. The result has a full story of about 15 minutes and an experimental level editor.
- Emberwick needed extra playtesting because of gameplay bugs, such as a character being in the wrong place for a quest after another story event moved them. The author found the ending emotionally affecting even though the model produced all the graphics, plot, characters, music and dialog. A ChatGPT GPT-6 Pro version looked great but played worse in his view.
- Battle Drones is a Command & Conquer-style real-time strategy game and his most successful project. Early versions from July with Claude Fable 5 were workable but not fun to play. Prompting Opus 5.5 to make it "a LOT more fun" and to port it to three.js transformed it.
- Battle Drones now has 2-4 player multiplayer through a vibe coded WebSockets relay server, medals, replays, seven maps, a random map generator and rule "mutators". It also lets different LLMs play each other in a mode that advances the game five seconds at a time. It was released under Apache 2.0, and Gabriel Turpin forked it as Panache, a steampunk Belle Époque version.
- Pumpkin Farmer (Quarter Sun Cove) is a cosy farming simulator inspired by the Half Moon Bay pumpkin festival, with a giant pumpkin weigh-off. Every character is a vegetarian animal, the mayor is a pelican, and a prompt to "surprise and delight" produced many easter eggs. It took a brainstorming session, a spec file, and nearly two days of Opus 5.5 Ultracode work. He is not yet convinced by its mechanics and finds it less fun than Battle Drones, but it is the kind of weird, personal game he wants more of.
- Vibe coded games combine AI-generated art, music, writing and code, which will offend some people. The author respects that view without strongly holding it, notes the games community's existing aversion to AI assets, and expects a split like the one seen with programming. He will not enter his games in traditional jams or competitions, saying he has not earned that right.
- No project took more than four hours of his own work, plus many hours of Claude Code running alone. He wants to see what happens when someone with better game design taste invests real creative time and iterates through playtesting.
- Games are a low-stakes use for vibe coding, though his audio-based multiplayer attempt gave his wife Natalie a nasty headache. His games are static HTML and JavaScript hosted on GitHub Pages or Cloudflare Pages, and frontier models already know libraries like three.js and Phaser.
- His suggested starting prompt is "Build a mobile-friendly three.js game where...", which works in chatgpt.com and claude.ai without a coding agent. He recommends switching to Codex or Claude Code after the proof-of-concept stage, and adding "Make it a LOT more fun" if the game falls flat.
