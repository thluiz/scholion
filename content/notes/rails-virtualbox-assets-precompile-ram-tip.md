---
title: "newb rails provisioning tip for VirtualBox and assets:precompile"
date: '2015-07-10T00:18:15-03:00'
category: webclip
summary: 'Tip for Rails newbies: when assets:precompile fails in a VirtualBox test VM, check /var/log/kern.log for clues and increase the VM’s RAM configuration.'
tags: ["rails", "virtualbox", "debugging", "deployment"]
has_commentary: false
generated_by: "openai/gpt-5.1"
sources:
  - title: "newb rails provisioning tip. If testing using VirtualBox and assets:precompile dies strangely, look at /var/log/kern.log and config more RAM"
    url: "https://twitter.com/pragdave/status/619325024781008897"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2015-07/twitter-com--rails-virtualbox-assets-precompile-ram-tip.md"
    kind: repo
---

Dave Thomas shares a brief tip for newcomers provisioning Rails apps under VirtualBox: strange failures during `assets:precompile` may be related to memory limits in the VM. He suggests checking `/var/log/kern.log` and adjusting the RAM configuration.

## Reading notes

- The advice is targeted at Rails beginners working on provisioning setups.
- The context is testing a Rails environment using VirtualBox.
- If the `assets:precompile` task fails in an unusual way, the suggested diagnostic step is to inspect `/var/log/kern.log`.
- Based on that log, a likely fix is to configure the VirtualBox VM with more RAM so the precompile step can complete.
