# QA Engineer Technical Assessment
### Application Under Test: OrangeHRM Demo (https://opensource-demo.orangehrmlive.com)

---

## 📁 Repository Structure

```
qa-assessment/
├── docs/
│   ├── test-plan.md                    # Test Plan (objectives, scope, strategy)
│   ├── test-cases-and-bug-reports.md   # Manual test cases + executed results + bug reports
│   └── qa-process-proposal.md          # Agile QA integration proposal (1–2 pages)
├── automation/
│   ├── pages/
│   │   ├── LoginPage.ts                # Page Object Model — Login
│   │   └── AddEmployeePage.ts          # Page Object Model — Add Employee
│   ├── tests/
│   │   ├── login.spec.ts               # Automated login test suite (TC-001 to TC-004)
│   │   └── add-employee.spec.ts        # Automated add-employee test suite (TC-005 to TC-007)
│   ├── playwright.config.ts            # Playwright configuration (Chrome + Firefox)
│   ├── package.json
│   └── README.md                       # ← Setup & run instructions for automation
├── api-tests/
│   ├── orangehrm-collection.json       # Postman collection (7 API test cases)
│   └── README.md                       # ← Setup & run instructions for API tests
└── README.md                           # ← This file
```

---

## 🧪 What's Tested

### User Journeys Covered

| # | Journey | Manual TCs | Automated | API |
|---|---------|-----------|-----------|-----|
| 1 | Login / Logout | TC-001–004 | ✅ `login.spec.ts` | TC-API-001, 002 |
| 2 | Add Employee | TC-005–007 | ✅ `add-employee.spec.ts` | TC-API-004, 005 |
| 3 | Employee Search & Update | TC-008–010 | — | TC-API-003, 006 |
| 4 | Leave Application | TC-011–013 | — | TC-API-007 |
| 5 | User Role Management | TC-014–015 | — | — |

### Bug Reports

| ID | Title | Severity | Status |
|----|-------|----------|--------|
| BUG-001 | Add Employee form accepts blank First Name | High | Open |
| BUG-002 | Leave application allows past-date submission without warning | Medium | Open |

---

## 🚀 Quick Start

### Run Automated UI Tests

```bash
cd automation
npm install
npx playwright install --with-deps chromium
npx playwright test
npx playwright show-report    # Open HTML report
```

### Run API Tests

```bash
npm install -g newman
newman run api-tests/orangehrm-collection.json
```

---

## 🛠️ Tech Stack

| Category | Tool |
|----------|------|
| UI Automation | Playwright 1.44+ (TypeScript) |
| Test Pattern | Page Object Model |
| API Testing | Postman + Newman |
| CI/CD | GitHub Actions |
| Reporting | Playwright HTML Report |

---

## 🎥 Demo Video

> **[📺 Watch Demo on Loom](https://loom.com/share/PLACEHOLDER)**  
> *(Replace with actual Loom/YouTube/Google Drive link before submission)*

The demo video covers:
- Test strategy overview (manual, automated, API)
- Live run of Playwright tests with results
- Postman collection walkthrough
- Repository structure walkthrough
- Key findings (BUG-001, BUG-002) and recommendations

---

## 📋 Documents

| Document | Location |
|----------|----------|
| Test Plan | [docs/test-plan.md](docs/test-plan.md) |
| Test Cases & Bug Reports | [docs/test-cases-and-bug-reports.md](docs/test-cases-and-bug-reports.md) |
| QA Process Proposal | [docs/qa-process-proposal.md](docs/qa-process-proposal.md) |
| Automation README | [automation/README.md](automation/README.md) |
| API Tests README | [api-tests/README.md](api-tests/README.md) |
