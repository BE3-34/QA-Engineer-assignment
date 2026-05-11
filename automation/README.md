# Automation — Setup & Execution Guide

## Overview

Automated UI tests for [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com) using **Playwright** (TypeScript) with the **Page Object Model** pattern.

### What's covered

| Test File | Journeys | Test Cases |
|-----------|----------|-----------|
| `tests/login.spec.ts` | Login / Logout | TC-001, TC-002, TC-003, TC-004 |
| `tests/add-employee.spec.ts` | Add Employee | TC-005, TC-006, TC-007 |

---

## Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Node.js | 18+ | https://nodejs.org |
| npm | 9+ | Bundled with Node |

---

## Setup

### 1. Install dependencies

```bash
cd automation
npm install
```

### 2. Install Playwright browsers

```bash
npx playwright install --with-deps chromium firefox
```

This downloads Chromium and Firefox browser binaries. Only needs to be run once.

---

## Running Tests

### Run all tests (Chromium + Firefox)

```bash
npx playwright test
```

### Run smoke suite only (Chromium, login tests)

```bash
npx playwright test tests/login.spec.ts --project=chromium
```

### Run a single test by title

```bash
npx playwright test --grep "TC-001"
```

### Run in headed mode (see the browser)

```bash
npx playwright test --headed
```

### Run with UI mode (interactive test explorer)

```bash
npx playwright test --ui
```

---

## Reports

### Open HTML report after a run

```bash
npx playwright show-report
```

The report is saved at `playwright-report/index.html` and includes:
- Pass/fail status per test
- Screenshots on failure
- Video recordings on failure
- Playwright traces (timeline of actions) on failure

### View a trace file

```bash
npx playwright show-trace playwright-report/trace.zip
```

---

## Project Structure

```
automation/
├── pages/                    # Page Object Models
│   ├── LoginPage.ts          # Login page interactions
│   └── AddEmployeePage.ts    # Add Employee page interactions
├── tests/                    # Test specs
│   ├── login.spec.ts         # Login / auth test suite
│   └── add-employee.spec.ts  # Add employee test suite
├── playwright.config.ts      # Playwright configuration
├── package.json
└── README.md
```

---

## CI/CD Integration (GitHub Actions)

The following workflow runs tests on every push and PR:

```yaml
# .github/workflows/playwright.yml
name: Playwright Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - name: Install dependencies
        working-directory: automation
        run: npm ci
      - name: Install Playwright browsers
        working-directory: automation
        run: npx playwright install --with-deps chromium
      - name: Run Playwright tests
        working-directory: automation
        run: npx playwright test --project=chromium
      - name: Upload HTML report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: automation/playwright-report/
```

---

## Known Issues

| Bug | Test | Behaviour |
|-----|------|-----------|
| BUG-001 | TC-006 in `add-employee.spec.ts` | Test **intentionally fails** — it asserts correct validation that the app does not currently enforce. This confirms the bug exists. |

---

## package.json

```json
{
  "name": "orangehrm-playwright-tests",
  "version": "1.0.0",
  "scripts": {
    "test": "playwright test",
    "test:smoke": "playwright test tests/login.spec.ts --project=chromium",
    "test:headed": "playwright test --headed",
    "report": "playwright show-report"
  },
  "devDependencies": {
    "@playwright/test": "^1.44.0",
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0"
  }
}
```
