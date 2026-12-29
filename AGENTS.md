# Project instructions

## Project overview

This repository contains my personal professional website.

The purpose of the website is to showcase my professional background, experience, projects and publications. It will also eventually include an AI-powered digital twin (chatbot) capable of answering questions about my professional profile.

The primary audiences are recruiters, potential collaborators and professional contacts.

The website should present a credible, accurate and distinctive professional profile, complementing rather than simply replicating my LinkedIn profile.

## Current objective

The current development milestone is the initial publicly deployed website.

The scope comprises:
- Homepage introducing my professional background and current interests.
- CV page presenting my education, employment history, qualifications and relevant experience.
- Projects page showcasing selected professional and personal projects.
- Publications page listing relevant academic publications.

The digital twin is a subsequent development milestone. Do not introduce chatbot functionality, RAG, databases or other infrastructure as part of the initial website implementation unless explicitly requested.

Prioritise a complete, polished implementation of the core pages over additional features.

## Content and accuracy

Content accuracy is particularly important for a professional portfolio.

- Do not invent qualifications, employment responsibilities, project details, technical experience, achievements, metrics or publications.
- Use information explicitly provided by me or contained in supplied source material.
- Where information is missing or ambiguous, ask me or use a clearly identified placeholder rather than making assumptions.
- Distinguish clearly between professional mechanical/nuclear engineering experience, software development experience and AI/ML experience.
- Do not exaggerate the extent of commercial AI/ML deployment experience or imply production-scale deployment where this is not supported by the source material.
- Prefer specific descriptions of what I personally did, the methods or technologies used, and the resulting outputs over generic descriptions of responsibilities.
- Avoid generic corporate language, inflated claims and clichéd marketing copy.
- Keep content concise and appropriate for a professional audience.

## Design and user experience

- Aim for a polished, modern and distinctive professional website.
- Avoid generic AI-generated website aesthetics, unnecessary visual effects and excessive animation.
- Prioritise readability, clear information hierarchy and straightforward navigation.
- Ensure the website works well on desktop, tablet and mobile devices.
- Use consistent typography, spacing, colours and reusable design components.
- Use semantic HTML and follow accessibility best practices, including keyboard navigation and visible focus states.
- Ensure links, navigation and interactive elements behave consistently.

Make sensible design decisions rather than introducing unnecessary complexity or asking for approval on every minor detail.

## Technical conventions

- Use the existing Next.js App Router, React, TypeScript and Tailwind CSS setup.
- Follow the existing project structure and conventions.
- Prefer Server Components unless client-side interactivity is genuinely required.
- Use TypeScript properly and avoid unnecessary use of `any` or disabling type checks.
- Build reusable components where they provide genuine value, but avoid over-engineering.
- Prefer straightforward, maintainable implementations over unnecessary abstractions.
- Keep content and presentation reasonably separated.
- Prefer locally maintained static content over databases or external content-management services for this project.
- Avoid adding dependencies unless they provide a clear benefit.
- Do not upgrade framework versions or introduce new infrastructure without a specific reason.

## Working practices

- Inspect the existing codebase and relevant configuration before making changes.
- Read the relevant installed Next.js documentation before implementing framework-specific functionality.
- Make focused changes consistent with the current milestone.
- Avoid unnecessary rewrites of existing working code.
- Do not introduce features outside the agreed scope.
- Do not commit or push changes to GitHub unless explicitly requested.
- Do not expose credentials, API keys or other secrets in client-side code or version control.

## Verification

- Do not routinely run linting, type checking, production builds or browser tests unless explicitly requested.
- Review your changes for obvious errors and inconsistencies before reporting completion.
- At the end of an implementation task, report what was implemented then identify any relevant checks that have not been performed and provide the commands needed to run them locally.
- Summarise any known limitations, outstanding issues or assumptions.
- Do not claim that functionality has been tested or verified unless it actually has been.
- Flag changes that warrant additional testing, particularly those involving security, dependencies, application configuration or server-side functionality.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->