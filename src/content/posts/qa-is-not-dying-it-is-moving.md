---
title: "QA isn't dying, it's moving"
pubDatetime: 2026-12-05T11:00:00+01:00
description: "Every few months someone announces the end of QA. After 13 years in testing, I think the role has changed, but AI didn't start that change."
draft: false
tags:
  - career
  - ai-in-testing
  - opinion
---

Every few months a new post announces the end of software testing. This autumn the reason was AI. My content radar picked up both sides of the argument in the same week: [AI and The Myth of the Death of QA](https://dev.to/swina/ai-and-the-myth-of-the-death-of-qa-2amd) and [The Manual Tester Role Is Dying. I'm the QE Lead Who Stopped Defending It.](https://dev.to/denis_skvortsov/the-manual-tester-role-is-dying-im-the-qe-lead-who-stopped-defending-it-4anl)

I've worked in QA for over 13 years. My first QA role was already a hybrid of manual and automated testing, in a small team of two testers working inside the development team. The job has changed a lot since then.

Both posts get something right. QA isn't going away, and the role of a tester who only runs manual checks at the end is fading. But AI didn't cause that change. It started long before AI.

## The change started before AI

Teams were getting leaner and more agile years before anyone used an LLM to write a test. The old model was a separate QA team at the end of the process. Developers finished a feature and handed it over the wall, and testers decided whether it could ship. That gatekeeper role is going away.

What replaced it is a tester who supports the development team. The main job is quick feedback on every change. A new feature gets tested manually once. After that, wherever it's possible, it goes into an automated regression suite that runs on every change, so the team knows within minutes if something broke.

This works because a feature that has been built and tested has a low risk of breaking if nobody changes it. Automated tests are good enough to confirm it still works. Manual testing happens when a risk analysis says it's needed, not by default. That frees testers to improve the test process and to do exploratory testing that finds new risks. Those risks then decide what gets automated next.

Quality also stopped being one person's responsibility. The tester isn't the only one who owns it anymore. The tester helps the whole team own it.

In my experience developers rarely push back on this. The automated tests give them a source of truth they can run themselves. They can check their own changes without taking someone else's time for general checks. If they think the tests miss something important for the feature they're building, they ask for help, or they write the tests themselves and QA reviews them.

### Where gatekeeping still makes sense

Gatekeeping isn't wrong everywhere. It makes sense where deploying and rolling back are expensive, which is often the case with old legacy infrastructure. A bad release there costs a lot, so a final check before it goes out is worth the wait.

Where deployment is quick and lean, a gate mostly slows you down. Without it you get a faster feedback loop and learn sooner what works for your software.

## What AI changed

AI didn't change the direction. It made the move faster and easier.

The biggest change I see is that AI lets you work at a "good enough" level on things you aren't an expert in. Many testers don't have DevOps skills, but with AI they can build and maintain the pipelines that run their automated tests. Another use is analysing an existing test suite to decide what to automate next to improve coverage.

One example from my own work: building and improving a test automation pipeline in GitLab. With AI's help I set it up to generate Allure reports and publish them on GitLab Pages, with a static URL that always points to the latest pipeline run. Developers who start a run to check their changes can find the results straight away, without asking anyone where to look.

AI still needs a human to check its work. It can analyse existing test coverage and suggest what to automate next, but someone still has to decide which of those tests are worth building. Some would only make the pipeline slower without telling the team anything new about the state of the application.

## What's growing

- **Risk analysis.** Deciding what needs manual testing, what automated checks can cover, and what isn't covered yet.
- **Exploratory testing.** Finding the risks nobody wrote down. What it finds decides what gets automated next.
- **Improving the test process.** The suites and pipelines that give the team quick feedback need maintaining and improving. The more code a team writes, the more this matters.
- AI also adds some new work on top:
  - **Checking the checkers.** AI can write tests quickly, but it can't decide what the right behaviour is when the requirement is vague, and a green suite can still be lying. Someone has to review what it wrote.
  - **Testing AI features.** Non-deterministic outputs, evaluations, repeated runs, prompt changes as releases. These are new test problems, and testers are well placed for them.

## What I'd tell someone starting now

- Learn to automate, so a feature you tested manually once can move into the regression suite.
- Learn risk analysis, so you can decide what still needs manual testing and what doesn't.
- Keep your exploratory testing skills. Asking good questions doesn't get automated.
- Use AI to get to "good enough" in areas outside your expertise, like CI pipelines, but review what it produces.

## The role that stays

The job was never "clicking through test cases". It was reducing the risk that something ships broken without anyone knowing. Today that mostly means helping the team find out quickly whether their change broke something.

We've heard the "replacement" story before. Years ago tools like Selenium were going to replace manual testing. They didn't. They changed the testing process, and manual and automated testing now exist side by side and complement each other.

AI is the next tool in that line. Use it where it helps, but remember it isn't free. It costs money, and every task you hand over is something you don't learn yourself. QA isn't dying. It's moving, the same way it moved when automation arrived.
