---
title: "What to do when users create multiple accounts to abuse your AI"
date: '2026-12-01T15:18:12+00:00'
category: webclip
summary: 'Author describes how players abuse free AI usage with multiple accounts and details a browser- and device-fingerprint based system to link accounts, balance abuse prevention and privacy, and even drop mandatory logins.'
tags: ["ai", "fraud-prevention", "browser-fingerprinting", "privacy"]
has_commentary: false
generated_by: "openai/gpt-5.1"
sources:
  - title: "What to do when users create multiple accounts to abuse your AI"
    url: "https://dev.to/hiper2d/what-to-do-when-users-create-multiple-accounts-to-abuse-your-ai-3mb2"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/dev-to--multi-account-abuse-detection-in-ai-games.md"
    kind: repo
---

The author runs an AI Werewolf game and saw a user create six Google accounts to bypass a $5/day limit, costing about $20 and exposing how easy multi-account abuse can be. Email, IP, and simple cookies are too easy to change, and SSO logins from Google and GitHub reveal little and cannot reliably link different identities. The author gradually adds browser ID cookies, IP analysis, and a rich set of browser-derived signals to fingerprint devices, building "soft", "machine", and "setup" keys and combining them in a multi-step algorithm to detect and link accounts that likely belong to the same person.

Collecting these signals feels invasive, yet all of them come from standard browser APIs that any site can use, and the data stays inside the game to fight quota abuse. The detection pipeline links accounts via browser ID, classifies device types, compares machine and setup keys, and aggregates weaker hints like shared IPs or sibling usernames, while treating some accounts as unverifiable and limiting their free start. This experience leads the author to see logins as less useful and to move toward guest play while maintaining abuse controls. Regular manual analysis by "Simona" checks patterns the algorithm might miss, and so far the known abusers are constrained, though the author notes the system is complex and may have bugs. The conclusion stresses both how much a browser can reveal and how existing tools like Brave, private windows, and VPNs can still effectively protect users who avoid being recognized.

## Reading notes

- An abuser created six Google accounts (reqaccv1–reqaccv6) and cycled through them as each hit a $5 daily limit, causing about $20 in costs.
- The disturbing part for the author was not the money but that the attack worked and there was no obvious way to stop it.
- The core problem is detecting duplicate accounts and linking them so they share a quota, showing messages like "Nice try" instead of full free usage.
- Ideal detection would rely on something a user cannot change that truly represents them, but this conflicts with privacy and practicality.
- Real ID or universal digital ID schemes could solve multi-account issues by tying people to strong identifiers, but create large security and trust risks.
- Another brute-force approach is to make signup so demanding that users give up after one account, but this hurts user experience and retention.
- Most players would prefer not having accounts at all, just instant play, so the author is adding guest support and rethinking how necessary logins are.
- The game uses Google and GitHub SSO to keep login to two clicks, but some visitors avoid it out of fear of sharing data that might be misused.
- From SSO logins the backend learns basic details: email (as account key), display name, and avatar URL.
- Google SSO adds a persistent Google account ID, email verification status, separate first/last names, and Workspace domain for organizational accounts.
- GitHub SSO adds a numeric ID (roughly indicating account age), username, creation date, counts of repos/followers/following, and optional company/location/bio.
- Even with this SSO data, there is no reliable way to tell that a Google account and a GitHub account with different emails belong to the same person.
- The first tactic is a browser ID: a unique user ID stored in cookies and used to link sessions and accounts that appear in the same browser.
- On first SSO login, the system creates an ID, stores it in the database, and saves it in browser cookies; later SSO logins send that ID back and get linked.
- The browser ID lives in httpOnly cookies and local storage so each can restore the other, but users can still clear both or switch browsers/incognito.
- IP addresses are read from Vercel headers that overwrite client-provided values, preventing spoofing at the HTTP level.
- The observed IP is the last public hop before Vercel and may represent a home router, carrier NAT, office gateway, or VPN, so it often aggregates many users.
- Combining browser ID and IP was an initial "simple" solution, but manual checks quickly found many multi-account patterns that slipped through.
- Client-side code (DeviceProvider) collects browser signals after page load and sends them with the browser ID to the server, which hashes and stores recent distinct sets.
- Current signals include OS and version, browser and version, graphics card, a canvas rendering hash, core and memory counts, screen details, and touch/phone flags.
- The game also reads timezone, which is tied to system clock and unaffected by VPNs, and the browser language list.
- The author notes many other signals are available without permission prompts, such as installed fonts, system voices, audio fingerprint, and detailed graphics caps.
- Additional signals include Android device model in Chrome, CPU architecture, counts of cameras/microphones/speakers, display preferences, keyboard layout, and ad-block presence.
- A particularly strong but intrusive signal is sometimes the real IP behind proxies, via browser video-call mechanisms, although many VPNs block this.
- The author feels uneasy about collecting extensive browser data but emphasizes it comes from standard APIs any site can call and is not shared externally.
- All collected signals remain in the game's database and are used only to detect multi-accounts within the game, not for cross-site tracking.
- The system derives three composite identifiers: soft key, machine key, and setup key, each answering slightly different questions about user sameness.
- The soft key is built from OS family, timezone, first language, and whether the device is phone or desktop with a given number of touch points.
- The machine key combines the soft key with graphics card, screen properties, CPU cores, and memory, and is very stable over time.
- The setup key augments the machine key with fonts, system voices, and audio fingerprint, aiming to approximate the same person's computer configuration.
- Soft keys are almost always stable, machine keys are very stable, while setup keys can change more as users tweak systems.
- On PCs the machine and setup keys are strong; on Macs the setup key is probably strong; on phones none of the keys are very strong because of fewer customizations.
- Only the soft key works reliably in the Brave browser, which deliberately hides or scrambles many fingerprinting signals.
- The detection algorithm first checks if a new account shares a browser ID with an older one; if so, they are immediately linked.
- Accounts using the same browser ID can include regular sessions and private windows on the same network within about 12 hours.
- Next, the device is classified as PC with named GPU, Mac, phone, or Brave instance, which affects how much weight subsequent matches receive.
- A machine key match within 72 hours on a PC leads to linking; on Macs or phones it is treated as a weak sign requiring further evidence.
- A setup key match on Mac or PC is considered strong enough for a direct link, though this step is still experimental.
- Weaker signs include same IP within seven days, sibling-like usernames, and a soft key shared by only a few accounts.
- Conflicting signals, such as different OS family or timezone, cancel the IP-based weak sign against a candidate match.
- Two independent weak signs cause accounts to be linked, while only one weak sign leads to a "flagged" status without automatic linking.
- If no signals match and the visit shows two marks like missing browser ID, Brave browser, mismatched system timezone vs IP, or a datacenter IP, the account is labeled unverifiable and gets a smaller initial free quota.
- Completely new, empty GitHub accounts are always treated as unverifiable, regardless of other matching signals.
- Building this system led the author to see that user login itself is less critical because SSO emails and profiles give little leverage for multi-account detection.
- Guests can be treated like free-tier users as long as abuse prevention works, reducing friction by removing the need for mandatory login.
- The author acknowledges the detection system is complex and likely to have bugs or unforeseen consequences, so its real value will only show over time.
- A weekly or so manual review by Simona scans user data and patterns to catch things the algorithm misses or misclassifies.
- The author monitors known "trickster" users but does not ban or penalize them, instead welcoming their efforts as a way to expose weaknesses.
- One case involved a heavy user hitting a $20/month limit followed by a new registration from Peru; initial suspicion of VPN gave way when data showed different languages and simultaneous play.
- The Peru case demonstrates how data review can challenge initial assumptions about multi-account behavior and VPN use.
- According to the author, all previously observed limit abusers are now constrained: their new accounts share budgets with old ones or do not receive the full free start.
- The author is waiting to see how abusers adapt and what new tricks they might use against the detection system.
- The browser can reveal a vast amount of information about a user, more than the author expected before implementing the system.
- Each individual signal is weak by itself because it is either easy to change or shared among many people, so only combinations become useful.
- From a privacy perspective, existing tools remain effective: Brave randomizes or hides many signals, private windows discard browser IDs, and VPNs mask IPs.
- Using Brave plus private windows and VPNs removes the author's two most reliable signals, making it hard to recognize users who actively avoid tracking.
