---
title: "Playwright Project Template"
description: "A reusable Playwright and TypeScript test framework template to copy into new automation projects."
tools:
  ["Playwright", "TypeScript", "Zod", "ESLint", "Prettier", "GitHub Actions"]
repoUrl: "https://github.com/RafalSzypulewski/PlaywrightProjectTemplate"
order: 3
---

## What it is

A starting point for a new test automation project, with a working example of every layer. The examples run against public demo systems (Sauce Demo and Restful Booker), to be replaced with your own application's pages, endpoints and specs.

## What's in it

- Page and component objects, and custom fixtures.
- Role-based authentication: a setup project signs in once per role and tests reuse the saved session.
- API testing on Playwright's `APIRequestContext`, with typed clients, Zod response validation and cleanup of created data.
- Environment configuration validated at startup, so a missing variable fails immediately.
- Test tags (`@smoke`, `@regression`, `@api`, `@e2e`, `@destructive`) with a script that rejects unknown or missing ones.
- A GitHub Actions pipeline: quality checks, `@smoke` on pull requests, sharded full regression on `main` and nightly, and one merged HTML report.
