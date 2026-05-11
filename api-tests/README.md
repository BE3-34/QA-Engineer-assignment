# API Tests — OrangeHRM

## Overview

Postman collection covering authentication, employee management, and leave type endpoints of the OrangeHRM REST API v2.

## Test Cases

| ID | Method | Endpoint | What's Tested |
|----|--------|----------|---------------|
| TC-API-001 | POST | `/api/v2/auth/login` | Valid login → 200, token returned |
| TC-API-002 | POST | `/api/v2/auth/login` | Invalid login → 401, no token |
| TC-API-003 | GET  | `/api/v2/pim/employees` | List employees → 200, array shape, pagination meta |
| TC-API-004 | POST | `/api/v2/pim/employees` | Create employee → 200, correct payload |
| TC-API-005 | GET  | `/api/v2/pim/employees/{id}` | Fetch by ID → 200, correct record |
| TC-API-006 | GET  | `/api/v2/pim/employees/999999` | Non-existent ID → 404, error body |
| TC-API-007 | GET  | `/api/v2/leave/leave-types` | Leave types → 200, array with id/name |

## Running with Postman (GUI)

1. Open Postman
2. **Import** → select `orangehrm-collection.json`
3. Open the collection and click **Run collection**
4. In the Collection Runner, click **Run OrangeHRM API Tests**
5. Review test results in the runner output

> **Important:** Run `TC-API-001 (Login)` first — it stores `authToken` automatically. All other requests depend on this token.

## Running with Newman (CLI)

Newman is the CLI runner for Postman collections, ideal for CI/CD.

### Install Newman

```bash
npm install -g newman
```

### Run the collection

```bash
newman run api-tests/orangehrm-collection.json --reporters cli,json --reporter-json-export api-tests/newman-report.json
```

### Run with HTML report

```bash
npm install -g newman-reporter-htmlextra
newman run api-tests/orangehrm-collection.json -r htmlextra --reporter-htmlextra-export api-tests/newman-report.html
```

## GitHub Actions Integration

```yaml
- name: Run API Tests
  run: |
    npm install -g newman
    newman run api-tests/orangehrm-collection.json --reporters cli,json \
      --reporter-json-export api-tests/newman-report.json
- name: Upload Newman Report
  if: always()
  uses: actions/upload-artifact@v4
  with:
    name: newman-report
    path: api-tests/newman-report.json
```
