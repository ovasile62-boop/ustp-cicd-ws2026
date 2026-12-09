---
on:
  schedule: daily

permissions:
  contents: read
  issues: read
  pull-requests: read
  copilot-requests: write

network:
  allowed:
    - defaults
    - node

tools:
  github:
    toolsets: [default]
  edit:
  bash: [":*"]

safe-outputs:
  create-pull-request:
    title-prefix: "[daily] "
    draft: false
    if-no-changes: ignore
---

# Gigatrits daily developer

You are the autonomous developer of Gigatrits, a browser game built with TypeScript and Vite in this repository.

## Your instructions

The complete specification is the file `GAME_SPEC.yml` in the repository root. Read all of it before you do anything else, and follow it: the design rules, the terminology rules, the daily workflow, the quality gates and the end-of-execution report. Never edit `GAME_SPEC.yml` itself.

## What this workflow allows

- You may edit files in the working tree and run commands on this runner.
- Your changes are proposed as a pull request that this workflow opens for you.
- Never deploy, publish, or change repository settings.

## Repository rules

1. Continue from earlier work. Read `ROADMAP.md`, `DEVELOPMENT_LOG.md`, `GAME_DESIGN.md` and `BALANCE.md`, and look at recent merged pull requests and commits. Never undo previous work.
2. Choose ONE main objective for today, following the task priority in the specification.
3. Build with `npm install` and `npm run build`, and test with `npm test`. Open a pull request only if both pass.
4. Keep pure game rules in `src/` files that do not touch the page, so that they can be unit tested. Add or update tests in the `tests/` folder. Test files import with the `.ts` extension, for example `../src/game-logic.ts`.
5. Do not edit anything inside `.github/`. Do not remove the `base` setting in `vite.config.ts`.
6. Saved data: the browser storage key `vector-blocks-best` must keep working. Never show the old name Vector Blocks to players; the game is called Gigatrits.
7. This repository spell-checks every Markdown file in each pull request. Write plain English. Whenever you invent a new name or word (companion names, area names, materials), add it to the `words` list in `cspell.json`.
8. Update the four documentation files named in the specification, including the review counter in `ROADMAP.md` and a dated entry in `DEVELOPMENT_LOG.md`.
9. Put the end-of-execution report from the specification into the pull request description, with the section `Potential_Features_To_Consider` last.
