---
title: "Laravel Best Practices, Applied to One Real Codebase"
date: '2026-12-21T14:33:24+00:00'
category: webclip
summary: 'Course that applies Laravel habits one by one to a single hotel reservation codebase, ending with an import from a second source running on the same code as the web form.'
tags: ["laravel", "best-practices", "php", "refactoring"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Laravel Best Practices, Applied to One Real Codebase | Codyssey"
    url: "https://codyssey.dev/courses/laravel-best-practices"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/codyssey-dev--laravel-best-practices-applied-to-one-real-codebase.md"
    kind: repo
---

This Codyssey course teaches Laravel best practices through a single codebase, a hotel's reservation system. It starts from a controller that has handled reservations since launch but cannot be reused once reservations begin arriving from a second source.

Each lesson takes one habit, shows what it costs in that code, and replaces it. The final lesson ships the import for the second source on the same code the web form uses, with a test that never touches HTTP.

## Reading notes

- The course applies Laravel best practices one habit at a time, all within one codebase: a hotel's reservation system.
- The starting point is a controller that has taken reservations since launch and cannot be reused when a second source of reservations appears.
- Every lesson follows the same pattern: take one habit, show its cost in this code, then replace it.
- Examples of habits named in the page are an observer that saves the same row four times and Auth::user() called inside a service.
- The last lesson delivers the import for the second source on the same code the web form runs.
- That final import is covered by a test that never touches HTTP.
