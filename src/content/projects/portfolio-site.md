---
title: "Personal Portfolio and Blog"
description: "This site: an Astro portfolio whose deployment is gated by its own tests."
tools:
  [
    "Astro",
    "TypeScript",
    "Playwright",
    "axe-core",
    "linkinator",
    "Lighthouse CI",
    "GitHub Actions",
    "GitHub Pages",
  ]
repoUrl: "https://github.com/RafalSzypulewski/rafalszypulewski.github.io"
ciUrl: "https://github.com/RafalSzypulewski/rafalszypulewski.github.io/actions/workflows/deploy.yml"
order: 5
---

## What it is

The site you are reading, built with Astro on the AstroPaper theme.

## What I tested

- Lint, format check, internal link check, Playwright tests and Lighthouse budgets run before every deploy. A failing check blocks it.
- Playwright tests use page objects and fixtures, and read expected values from the site's own source.
- axe-core scans every page in light and dark themes.
- `@smoke` tests run against the live site after each deploy.
