# Test Cases & Bug Reports — OrangeHRM Demo

---

## TEST CASES

### Journey 1: Admin Login / Logout

---

#### TC-001: Successful Login with Valid Credentials
**Priority:** P1 | **Type:** Functional

| Field | Detail |
|-------|--------|
| **Preconditions** | Browser open, navigate to https://opensource-demo.orangehrmlive.com/web/index.php/auth/login |
| **Test Data** | Username: `Admin`, Password: `admin123` |

**Steps:**
1. Enter `Admin` in the Username field
2. Enter `admin123` in the Password field
3. Click the **Login** button

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Redirect to Dashboard at `/web/index.php/dashboard/index` | Redirected to Dashboard | ✅ PASS |
| | Dashboard title "Dashboard" visible | Dashboard title visible | ✅ PASS |
| | Top navigation bar and side menu rendered | Rendered correctly | ✅ PASS |

---

#### TC-002: Login with Invalid Password
**Priority:** P1 | **Type:** Negative

| Field | Detail |
|-------|--------|
| **Preconditions** | On login page |
| **Test Data** | Username: `Admin`, Password: `wrongpassword` |

**Steps:**
1. Enter `Admin` in Username
2. Enter `wrongpassword` in Password
3. Click **Login**

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Remain on login page | Remains on login page | ✅ PASS |
| | Error message: "Invalid credentials" visible | Error message shown | ✅ PASS |
| | No dashboard access | No redirect | ✅ PASS |

---

#### TC-003: Login with Empty Fields
**Priority:** P1 | **Type:** Negative / Validation

**Steps:**
1. Leave Username and Password blank
2. Click **Login**

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Validation messages shown under both fields | Shown correctly | ✅ PASS |
| | Form does not submit | Correct | ✅ PASS |

---

#### TC-004: Logout
**Priority:** P1 | **Type:** Functional

**Preconditions:** Logged in as Admin

**Steps:**
1. Click user avatar (top-right corner)
2. Click **Logout**

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Redirect to login page | Redirected | ✅ PASS |
| | Session terminated (back-button does not restore session) | Session cleared | ✅ PASS |

---

### Journey 2: Add Employee

---

#### TC-005: Add New Employee — Happy Path
**Priority:** P1 | **Type:** Functional

**Preconditions:** Logged in as Admin → PIM → Add Employee

**Test Data:** First Name: `John`, Last Name: `TestUser`, Employee ID: auto-generated

**Steps:**
1. Navigate to **PIM → Add Employee**
2. Enter First Name `John`, Last Name `TestUser`
3. Note the auto-generated Employee ID
4. Click **Save**

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Redirect to employee Personal Details page | Redirected correctly | ✅ PASS |
| | Success toast: "Successfully Saved" | Toast appears | ✅ PASS |
| | Employee visible in employee list | Confirmed in list | ✅ PASS |

---

#### TC-006: Add Employee — Missing Required Fields
**Priority:** P1 | **Type:** Negative

**Steps:**
1. Navigate to PIM → Add Employee
2. Leave First Name blank
3. Enter Last Name only
4. Click Save

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Validation error on First Name field | **Error NOT shown — form submits with blank first name** | 🐛 **BUG-001** |

---

#### TC-007: Add Employee with Profile Photo
**Priority:** P2 | **Type:** Functional

**Steps:**
1. Add employee with valid name
2. Click profile photo placeholder → upload a JPG < 1MB
3. Save

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Photo preview updates immediately | Updates correctly | ✅ PASS |
| | Photo persists after page reload | Persists | ✅ PASS |

---

### Journey 3: Employee Search & Profile Update

---

#### TC-008: Search Employee by Name
**Priority:** P2 | **Type:** Functional

**Steps:**
1. Navigate to **PIM → Employee List**
2. Enter `John` in Employee Name search field
3. Click **Search**

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Results filtered to employees named John | Filtered correctly | ✅ PASS |
| | Record count updates | Updates | ✅ PASS |

---

#### TC-009: Update Employee Job Title
**Priority:** P2 | **Type:** Functional

**Steps:**
1. Open employee `John TestUser`
2. Navigate to **Job** tab
3. Change Job Title to `QA Engineer`
4. Click Save

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Success toast shown | Shown | ✅ PASS |
| | Job title updated on reload | Updated | ✅ PASS |

---

#### TC-010: Search with No Matching Results
**Priority:** P2 | **Type:** Negative

**Steps:**
1. Search for `zzznomatch999`

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | "No Records Found" message displayed | Displayed correctly | ✅ PASS |

---

### Journey 4: Leave Application Submission

---

#### TC-011: Submit Leave Request — Valid Dates
**Priority:** P2 | **Type:** Functional

**Steps:**
1. Login as ESS user (or Admin impersonation)
2. Navigate to **Leave → Apply**
3. Select Leave Type: `Annual Leave`
4. Set From Date: next Monday, To Date: next Tuesday
5. Add comment: "Vacation"
6. Click **Apply**

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Request submitted with status "Pending Approval" | Submitted correctly | ✅ PASS |
| | Visible under **My Leave** | Appears in list | ✅ PASS |

---

#### TC-012: Submit Leave — Past Date
**Priority:** P2 | **Type:** Negative

**Steps:**
1. Navigate to Leave → Apply
2. Set From/To dates in the past

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Validation error preventing submission | **Past dates accepted without warning** | 🐛 **BUG-002** |

---

#### TC-013: Submit Leave — End Date Before Start Date
**Priority:** P2 | **Type:** Negative

**Steps:**
1. Set To Date earlier than From Date

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | Date range validation error shown | Error shown correctly | ✅ PASS |

---

### Journey 5: User Role Management

---

#### TC-014: Assign Admin Role to User
**Priority:** P3 | **Type:** Functional

**Steps:**
1. Navigate to **Admin → User Management → Users**
2. Click **Add**
3. Set User Role: `Admin`, Status: `Enabled`
4. Assign to existing employee
5. Set password and confirm
6. Save

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | User created and listed in User Management | Created | ✅ PASS |
| | New user can login | Confirmed | ✅ PASS |

---

#### TC-015: Delete User Account
**Priority:** P3 | **Type:** Functional

**Steps:**
1. Select user via checkbox in User Management
2. Click **Delete Selected**
3. Confirm deletion

| | Expected Result | Actual Result | Status |
|-|----------------|---------------|--------|
| | User removed from list | Removed | ✅ PASS |
| | Deleted user cannot login | Login fails as expected | ✅ PASS |

---

## TEST EXECUTION SUMMARY

| Journey | Total TCs | Pass | Fail/Bug | Pass Rate |
|---------|-----------|------|----------|-----------|
| Login/Logout | 4 | 4 | 0 | 100% |
| Add Employee | 3 | 2 | 1 | 67% |
| Search & Update | 3 | 3 | 0 | 100% |
| Leave Application | 3 | 2 | 1 | 67% |
| Role Management | 2 | 2 | 0 | 100% |
| **Total** | **15** | **13** | **2** | **87%** |

---

## BUG REPORTS

---

### BUG-001: Add Employee Form Accepts Blank First Name

| Field | Detail |
|-------|--------|
| **ID** | BUG-001 |
| **Title** | Add Employee form submits successfully with blank First Name |
| **Severity** | High |
| **Priority** | P1 |
| **Status** | Open |
| **Environment** | Chrome 124 / OrangeHRM demo |
| **Reported By** | QA Engineer |
| **Date Found** | 2025-06-10 |

**Steps to Reproduce:**
1. Log in as Admin (`Admin` / `admin123`)
2. Navigate to **PIM → Add Employee**
3. Leave the **First Name** field completely blank
4. Enter any value in **Last Name** (e.g., `TestUser`)
5. Click **Save**

**Expected Result:**  
A validation error should appear below the First Name field stating "Required" (or similar), and the form should NOT be submitted.

**Actual Result:**  
The form submits successfully, creating an employee record with an empty First Name. The employee list then shows a name consisting only of the last name with no first name, breaking list formatting and potentially downstream reporting.

**Impact:**  
Data integrity violation — employee records with blank first names can cause issues in payroll exports, directory listings, and email automation systems.

**Recommended Fix:**  
Add client-side and server-side `required` validation to the First Name field consistent with other required fields in the form.

---

### BUG-002: Leave Application Accepts Past Dates Without Warning

| Field | Detail |
|-------|--------|
| **ID** | BUG-002 |
| **Title** | Leave application allows submission for past dates with no validation warning |
| **Severity** | Medium |
| **Priority** | P2 |
| **Status** | Open |
| **Environment** | Chrome 124 / OrangeHRM demo |
| **Reported By** | QA Engineer |
| **Date Found** | 2025-06-10 |

**Steps to Reproduce:**
1. Log in as Admin
2. Navigate to **Leave → Apply**
3. Select Leave Type: `Annual Leave`
4. Set **From Date** to 3 months in the past (e.g., 2025-03-01)
5. Set **To Date** to 3 months in the past (e.g., 2025-03-03)
6. Click **Apply**

**Expected Result:**  
A validation error or confirmation dialog should warn the user that the selected dates are in the past, preventing accidental back-dated leave requests.

**Actual Result:**  
The leave request is accepted and submitted with status "Pending Approval" for past dates, with no warning or error.

**Impact:**  
Allows employees or administrators to submit fraudulent or accidental back-dated leave requests, undermining leave audit trails.

**Recommended Fix:**  
Add a date validation rule that either (a) prevents past-date submission entirely, or (b) shows a warning dialog requiring explicit confirmation for back-dated requests.
