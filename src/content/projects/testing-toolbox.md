---
title: "Testing Toolbox"
description: "17 browser-based tools for software testers that run entirely on your own machine."
tools:
  [
    "JavaScript",
    "Playwright",
    "node:test",
    "axe-core",
    "GitHub Actions",
    "GitHub Pages",
  ]
repoUrl: "https://github.com/RafalSzypulewski/testing-toolbox"
ciUrl: "https://github.com/RafalSzypulewski/testing-toolbox/actions/workflows/test.yml"
order: 2
---

## What it is

A set of small tools for everyday testing work, live at [rafalszypulewski.github.io/testing-toolbox](https://rafalszypulewski.github.io/testing-toolbox/). There is no backend, no analytics and no build step: nothing you type is sent anywhere.

The 17 tools include counter, random and naughty strings, Polish test data with valid checksums, a JSON toolkit (JSONPath, format conversion, semantic compare, JSON Schema validation), a pairwise generator, a file generator, boundary values, text diff, a regex tester, a JWT decoder and a hash calculator.

## What I tested

- Unit tests for the logic behind the tools, using Node's built-in test runner on Node 22 and 24.
- Playwright tests that use each tool the way a person would, at desktop and 320 px phone width. Any console error or uncaught exception fails the test.
- axe-core scans in light and dark themes, plus keyboard, reflow and colour contrast checks aimed at WCAG 2.2 AA.
- Downloaded PDF and PNG files are checked with independent software.
- Both suites run in GitHub Actions on every push to `main` and on every pull request.

Screen reader and voice control testing has not been done yet.
