# Test Plan — OrangeHRM Demo Application
**Version:** 1.0  
**Date:** 2025-06-10  
**Author:** QA Engineer  
**Application Under Test:** OrangeHRM (https://opensource-demo.orangehrmlive.com)

---

## 1. Objectives & Scope

### 1.1 Objectives
- Validate core user-facing workflows of the OrangeHRM demo SaaS HR application
- Identify functional defects, UI inconsistencies, and broken validation logic
- Establish a repeatable, automated regression suite for critical paths
- Validate public API endpoints for correctness, error handling, and payload integrity

### 1.2 Scope

**In Scope:**
| # | User Journey |
|---|-------------|
| 1 | Admin Login / Logout |
| 2 | Employee Creation (Add Employee) |
| 3 | Employee Search & Profile Update |
| 4 | Leave Application Submission |
| 5 | User Role & Permission Management |

**Out of Scope:**
- Performance / load testing
- Mobile native app testing
- Third-party integrations (payroll, background check vendors)
- Data migration or import/export edge cases

---

## 2. Assumptions

- The OrangeHRM demo environment at `https://opensource-demo.orangehrmlive.com` is stable and accessible throughout testing.
- Default credentials (`Admin` / `admin123`) remain valid.
- Demo data (existing employees, leave types) is pre-seeded and not wiped between sessions.
- Network connectivity is stable for API and UI tests.
- No captcha or rate-limiting blocks automated test execution on the demo server.

---

## 3. Environment & Tools

### 3.1 Test Environment
| Parameter | Value |
|-----------|-------|
| Application URL | https://opensource-demo.orangehrmlive.com |
| Environment Type | Shared demo (cloud-hosted) |
| Browser | Chrome 124+, Firefox 125+ |
| OS | macOS / Ubuntu 22.04 |

### 3.2 Tools
| Category | Tool | Version |
|----------|------|---------|
| UI Automation | Playwright | 1.44+ |
| Language | TypeScript | 5.x |
| Test Runner | Playwright Test | 1.44+ |
| API Testing | Postman | 11.x |
| Bug Tracking | GitHub Issues | — |
| CI/CD | GitHub Actions | — |
| Reporting | Playwright HTML Report | — |
| Version Control | Git + GitHub | — |

---

## 4. Manual Test Strategy

- **Exploratory testing** performed first to understand application flows and identify edge cases not in formal test cases.
- **Structured test cases** written for all 5 user journeys using a Given/When/Then format.
- Test execution recorded in the Test Cases document with Pass/Fail/Blocked status.
- Defects logged as GitHub Issues with severity classification and steps to reproduce.

### Risk-Based Prioritisation
| Priority | Journey | Rationale |
|----------|---------|-----------|
| P1 | Login/Logout | Gate to all other functionality |
| P1 | Add Employee | Core data creation flow |
| P2 | Employee Search & Update | High-frequency daily use |
| P2 | Leave Application | End-user self-service path |
| P3 | Role Management | Admin-only, lower frequency |

---

## 5. Automated Test Strategy

### 5.1 Framework
Playwright (TypeScript) with the Page Object Model (POM) pattern.

### 5.2 Coverage Targets
- **Smoke suite:** Login, Add Employee — run on every PR
- **Regression suite:** All 5 journeys — run nightly
- **API suite:** Postman / Newman — run on every PR via GitHub Actions

### 5.3 CI/CD Integration
```
PR opened → GitHub Actions triggers:
  1. npm install
  2. npx playwright test --project=chromium (smoke)
  3. newman run api-tests/orangehrm-collection.json
  4. Upload Playwright HTML report as artifact
```

### 5.4 Flakiness Mitigation
- `waitForSelector` / `waitForURL` over arbitrary `setTimeout`
- Retry logic: `retries: 2` in `playwright.config.ts`
- Isolated browser contexts per test
- Test data created fresh within each test where possible

---

## 6. API Testing Strategy

- Target: OrangeHRM REST API v2 (`/web/index.php/api/v2/`)
- Auth: Session cookie obtained via login endpoint
- Coverage: CRUD for employee records, leave types listing, authentication
- Assertions: HTTP status codes, JSON schema validation, error message content

---

## 7. Entry & Exit Criteria

### Entry Criteria
- Application is accessible and login succeeds with default credentials
- Test environment is confirmed stable
- All test cases reviewed and approved

### Exit Criteria
- 100% of P1 test cases executed
- 90%+ of P2/P3 test cases executed
- All P1 defects resolved or risk-accepted
- Automated smoke suite passing in CI

---

## 8. Defect Severity Definitions

| Severity | Definition |
|----------|-----------|
| Critical | System crash, data loss, or complete blocker to core flow |
| High | Major feature broken; workaround is difficult |
| Medium | Feature partially broken; workaround exists |
| Low | Cosmetic issues, minor UI inconsistencies |
