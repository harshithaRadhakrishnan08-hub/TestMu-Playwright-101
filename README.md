# TestMu AI Playwright 101: Coding Assignment

Automated browser tests written with Playwright and TypeScript, executed on the TestMu AI cloud grid across macOS and Windows.

## Contents

- [Overview](#overview)
- [Tech stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Configuration](#configuration)
- [Running the tests](#running-the-tests)
- [Test scenarios and session IDs](#test-scenarios-and-session-ids)
- [Project structure](#project-structure)
- [Notes](#notes)

## Overview

This repository contains the coding assignment for the TestMu AI Certified Playwright 101 Professional certification. It has three test scenarios, and each one was run on a macOS session and a Windows session on the TestMu AI grid. Network logs, video recording, screenshots and console logs are enabled for each session.

## Tech stack

- Playwright Test (`@playwright/test`)
- TypeScript
- Node.js
- TestMu AI cloud grid

## Prerequisites

- Node.js (LTS version recommended)
- npm
- A TestMu AI account (username and access key)

## Setup

```bash
git clone https://github.com/harshithaRadhakrishnan08-hub/TestMu-Playwright-101.git
cd TestMu-Playwright-101
npm install
npx playwright install
```

## Configuration

Credentials are read from environment variables (.env file) and are not stored in the repository.

| Variable | Description |
|---|---|
| `<USERNAME_VARIABLE>` |  TestMu AI username |
| `<ACCESS_KEY_VARIABLE>` |  TestMu AI access key |

## Running the tests

Run the whole suite:

```powershell
npx playwright test/ npm run test 
```
Open the HTML report after a run:

```bash
npx playwright show-report
```

> Add or adjust commands here to match how your project runs tests on the grid (for example, a custom npm script).

## Projects
- **Projects:** Chrome on Windows and Firefox on macOS, both run on the TestMu AI grid is configured under projects section in playwright.config.ts file

| Project name | Browser | OS | Viewport |
|---|---|---|---|
| `chrome:latest:Windows 10@lambdatest` | Chrome (latest) | Windows 10 | 1280 x 1080 |
| `pw-firefox:latest:MacOS Sonoma@lambdatest` | Firefox (latest) | macOS Sonoma | 1920 x 1080 |

Project names follow the `browser:version:OS@lambdatest` pattern used to select the browser and platform on the TestMu AI grid.

## Test scenarios and session IDs

| Scenario | Description | macOS session ID | Windows session ID |
|---|---|---|---|
| 1 | `Test Scenario 1` | DA-MAC-3450453-1795560216815642888WPE | DA-WIN-3450453-1795560216760272418RYR |
| 2 | `Test Scenario 2` | DA-MAC-3450453-1795560217055662180INI | DA-WIN-3450453-1795560216807702056OFX |
| 3 | `Test Scenario 3` | DA-MAC-3450453-1795560216815929399EFL | DA-WIN-3450453-1795560217056124004VWM |

Each session has video, screenshots, console logs and network logs available in the TestMu AI dashboard.

## Project structure

```
<replace with your actual structure, for example>
.
├── tests/                 # Test files
├── test-input/            # Test input in JSON 
├── playwright.config.ts   # Playwright and grid configuration
├── package.json
└── README.md
```

## Notes

- The repository is private and shared with the certification reviewers.
- `node_modules/`, test output folders and `.env` are excluded through `.gitignore`.
- No credentials are committed to this repository.
