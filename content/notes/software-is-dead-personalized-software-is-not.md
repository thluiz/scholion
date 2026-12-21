---
title: "Software is dead, personalized software is not"
date: '2026-12-21T14:09:10+00:00'
category: webclip
summary: 'The author argues that selling boxed software is dead while personalized, AI-built software will multiply, and shares lessons from building Blank Slate and from customizing his own tools.'
tags: ["personalized-software", "ai-agents", "software-engineering", "product-engineering"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Stay Caffeinated - software is dead, personalized software is not"
    url: "https://www.staycaffeinated.com/2026/12/02/software-is-dead-personalized-software-is-not.html"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/staycaffeinated-com--software-is-dead-personalized-software-is-not.md"
    kind: repo
---

The author claims that software as a boxed product sold through app stores is dead, but that the amount of software will grow sharply because AI coding agents let anyone build what they need. He supports this with a list of tools he built over the past year, ranging from a agentic IDE and a flashcard app to small utilities, game addons and apps for his girlfriend. His thesis is that in the future people will describe what they want in a chat box and get a personalized app instead of searching an app store.

That idea led to Blank Slate, a personal prototype app that starts empty and becomes whatever the user describes. Watching his girlfriend and others use it taught him that most users are not product engineers: they know their own pain but not how to shape a solution. He ends by admitting he has no answer yet to how product engineers can ship software that users can customize and still be supported.

## Reading notes

- The more accurate version of "software is dead" is that selling boxed software as a business is dead, since a $20 Codex subscription can rebuild nearly any app-store app.
- Over the last year he replaced much of his daily software with his own builds, with project timelines from 5 minutes to 8 months, including ness (an agentic IDE), loch (agent history tracking), grow (a flashcard app for learning German), meeting-alert, midterms-watcher, and two World of Warcraft addons (coinwise and zonequest).
- Thesis: software is dead, personalized software is not. People will type what they want and get an app on their phone instead of settling for a half-correct, ad-filled app-store option.
- Blank Slate is a download that is an empty app; the user presses "New App", tells the agent what to build, and later asks for changes through the blank slate icon. It is meant as a personal prototype, unlike tools such as Lovable or Major that build apps for others.
- Technically it runs on the user's own OpenRouter key, with the agent harness running locally on the phone (closing the app kills the agent). The generated apps are React Native (Expo) apps in the same runtime, with a not-yet-secure sandbox and common native modules such as camera and haptics preinstalled.
- He used it to make a pomodoro timer, a midterms app, an immigration-status tracker and an idle game with no in-app purchases. He does not expect to release it publicly because it would not pass App Store review under the mini-apps guideline, but anyone with an Apple developer account can have Claude install it.
- Main lesson from watching others: the software engineer's job is not writing code but listening to users, understanding their pain and deciding the shape of the solution. Users such as his girlfriend know their pain but not the process of building.
- He does not rule out AI handling that part too, but current AI is more sycophantic than a typical product engineer, and he expects that to be the next hurdle. He cites a Steve Jobs-style idea that building products is more about saying No to customers than Yes.
- Two experiments came out of this: a vibe-app store where no apps exist until installed (AI generates listings and screenshots, then Blank Slate builds the app), and a way to share apps, which raises the question of how to support software after a recipient has modified it.
- For ness, plugin systems like those of vscode, atom, vim and emacs limit customization, and a user rebuilt core parts of the system to automate agents from incoming tickets. He doubts any interface could offer the flexibility that code agents allow.
- His own workaround is a local fork where he rebases and reapplies his 8 custom patches on each release, which takes around 30 minutes of Codex working through conflicts. It is not automatic, and it only works for users willing to keep a fork, install the toolchain and sign their own apps. He has no solution yet for letting any user customize this way.
