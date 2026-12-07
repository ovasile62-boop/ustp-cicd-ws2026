# USTP CI/CD Tetris (Vector Blocks)

[![Build](https://github.com/ovasile62-boop/ustp-cicd-ws2026/actions/workflows/build.yml/badge.svg?event=push)](https://github.com/ovasile62-boop/ustp-cicd-ws2026/actions/workflows/build.yml)
[![Publish](https://github.com/ovasile62-boop/ustp-cicd-ws2026/actions/workflows/publish.yml/badge.svg)](https://github.com/ovasile62-boop/ustp-cicd-ws2026/actions/workflows/publish.yml)
[![Release](https://github.com/ovasile62-boop/ustp-cicd-ws2026/actions/workflows/release.yml/badge.svg)](https://github.com/ovasile62-boop/ustp-cicd-ws2026/actions/workflows/release.yml)
[![Spellcheck](https://github.com/ovasile62-boop/ustp-cicd-ws2026/actions/workflows/spellcheck.yml/badge.svg)](https://github.com/ovasile62-boop/ustp-cicd-ws2026/actions/workflows/spellcheck.yml)

A browser-playable Tetris game built with TypeScript and Vite. This repository is the practical assignment for the CI/CD course at USTP (winter semester 2026).

## Play online

The game is published on GitHub Pages: <https://ovasile62-boop.github.io/ustp-cicd-ws2026/>

## Developer instructionicles

### Prerequisites

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 22.18 or newer (the tests use the built-in Node.js test runner)

### Set up

```sh
git clone https://github.com/ovasile62-boop/ustp-cicd-ws2026.git
cd ustp-cicd-ws2026
npm install
```

### Run locally

```sh
npm run dev
```

Vite prints a local URL where you can play.

### Build

```sh
npm run build
```

The finished web application is written to the `dist` folder. To try the production build locally, run `npm run preview`.

### Test

```sh
npm test
```

The unit tests are in the `tests` folder and cover the game rules in `src/game-logic.ts`.

## How to play

| Action | Keys |
| --- | --- |
| Move | ← / → (or A / D) |
| Soft drop | ↓ (or S) |
| Rotate | ↑ / X (or W) |
| Hard drop | Space |
| Hold piece | C (or Shift) |
| Pause / resume | P (or Escape) |
| Restart after game over | Enter |

## Workflows

- **Build:** builds the app, uploads it as an artifact, and runs the tests on Ubuntu and Windows. It runs for every pull request and every push to `main`.
- **Publish:** deploys the built app to GitHub Pages. It is started manually.
- **Release:** creates a GitHub release with the build attached when a tag like `v1.0.0` is pushed.
- **Spellcheck:** checks the spelling of all Markdown files in every pull request.
