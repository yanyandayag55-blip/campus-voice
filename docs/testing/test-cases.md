# Campus Voice Test Cases

Environment: Windows 11, Node v26.15.0, PostgreSQL-compatible implementation, Chrome/Edge developer tools.

Accounts used (invented data only):

| Account | Role | Password |
|---|---|---|
| student@school.edu | Student | password123 |
| student2@school.edu | Student | password123 |
| teacher@school.edu | Teacher | password123 |
| admin@school.edu | Administrator | password123 |
| guidance@school.edu | Guidance | password123 |

Run `node docs/testing/run-tests.js` to execute the evidence harness. Each case writes a text evidence file under `docs/evidence/`.

## Test cases

| ID | Title | Category | Precondition | Steps | Expected result | Req. | AI | Actual | Result | Evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-01 | Valid named submission | Functional | Logged in as `student@school.edu`; `/submit` open | 1. Select Feedback. 2. Select General Suggestion. 3. Enter subject `Library hours`. 4. Enter message `Please extend library hours on Fridays.`. 5. Select Medium. 6. Leave anonymous unchecked. 7. Submit. | Status 200; success page shows a `CV-` tracking code; a feedback row exists with `user_id` equal to the student id and status Pending. | FR-1 | AI-03 | Harness assertion passed. | Pass | `docs/evidence/TC-01-valid-named-submission.txt` |
| TC-02 | Empty required fields | Negative | Logged in as `student@school.edu`; `/submit` open | 1. Leave type, category, subject, message and urgency empty. 2. Submit. | Status 400; submit form remains; message `Please fill in all required fields.` appears; no feedback row is inserted. | FR-1 | AI-05 | Harness assertion passed. | Pass | `docs/evidence/TC-02-empty-required-fields.txt` |
| TC-03 | Subject and message limits | Boundary | Logged in as `student@school.edu`; `/submit` open | 1. Submit subject `S`.repeat(100) and message `M`.repeat(2000). 2. Submit subject `S`.repeat(101) and message `M`.repeat(2001). | The 100/2000 submission is accepted; the 101/2001 submission returns 400 with the exact subject/message limit errors and inserts no row. | FR-1 | AI-05 | Harness assertion passed. | Pass | `docs/evidence/TC-03-subject-and-message-boundaries.txt` |
| TC-04 | Direct URL role block | Security | Logged in as `student@school.edu`; private window | 1. Open `/admin/dashboard` directly. 2. Open `/guidance/dashboard` directly. | Each request returns 403; the 403 page says the user does not have permission; no dashboard data is rendered. | FR-6 | AI-03 | Harness assertion passed. | Pass | `docs/evidence/TC-04-direct-url-role-guard.txt` |
| TC-05 | Unique tracking code | Functional | PostgreSQL database available; `/submit` open | 1. Submit a valid feedback. 2. Submit a second valid feedback. 3. Compare tracking codes. | Each submission receives a unique `CV-` code; duplicate code lookup finds no existing row before insert. | FR-3 | AI-05 | Harness assertion passed. | Pass | `docs/evidence/TC-05-unique-tracking-code.txt` |
| TC-06 | Valid login and logout | Functional | Logged out; accounts exist | 1. Log in with `student@school.edu` and `password123`. 2. Open `/student/dashboard`. 3. Log out. 4. Open `/student/dashboard` again. | Login redirects to `/student/dashboard`; logout destroys the session; the second dashboard request redirects to `/login`. | FR-5 | AI-04 | Harness assertion passed. | Pass | `docs/evidence/TC-06-login-and-logout.txt` |
| TC-07 | Public tracking lookup | Functional | A valid tracking code exists; logged out | 1. Open `/track`. 2. Enter the valid code. 3. Submit. 4. Enter `CV-NOTFOUND`. | Valid code shows subject, status and reply; `CV-NOTFOUND` shows `Code not found` and no submission data. | FR-4 | AI-05 | Harness assertion passed. | Pass | `docs/evidence/TC-07-public-tracking-lookup.txt` |
| TC-08 | Administrator filters | Functional | Logged in as `admin@school.edu`; feedback rows exist for categories General Suggestion and Facilities | 1. Open `/admin/dashboard`. 2. Filter category General Suggestion. 3. Filter status Pending. 4. Search keyword `Library`. | Only rows matching all three filters are shown; no other category, status or keyword appears. | FR-7 | AI-02 | Harness assertion passed. | Pass | `docs/evidence/TC-08-administrator-filters.txt` |
| TC-09 | Reply and resolve | Functional | Logged in as `admin@school.edu`; an admin-assigned Pending feedback exists | 1. Open feedback details. 2. Enter `We reviewed this request.`. 3. Choose resolve. 4. Submit. | Status becomes Resolved, response is stored, responded_by is the admin id, resolved_at is set, and the dashboard redirects. | FR-8 | AI-06 | Harness assertion passed. | Pass | `docs/evidence/TC-09-reply-and-resolved-status.txt` |
| TC-10 | Safety category routing | Functional | Logged out; `/submit` open | 1. Submit valid feedback with category Safety. 2. Submit valid feedback with category Bullying / Well-being. 3. Log in as guidance. | Both rows are assigned to guidance and appear only in `/guidance/dashboard`; neither appears in `/admin/dashboard`. | FR-9 | AI-05 | Harness assertion passed. | Pass | `docs/evidence/TC-10-guidance-routing.txt` |
| TC-11 | Summary reports | Functional | Logged in as `admin@school.edu`; rows exist in Pending, In Review and Resolved states | 1. Open `/reports`. 2. Read all report values. | Total, Pending, In Review, Resolved, resolution rate, average days and category counts match database rows exactly. | FR-10 | AI-06 | Harness assertion passed. | Pass | `docs/evidence/TC-11-summary-reports.txt` |
| TC-12 | Staff account management | Functional | Logged in as `admin@school.edu`; account `staff2@school.edu` does not exist | 1. Open `/admin/users`. 2. Add staff2 as guidance. 3. Deactivate staff2. 4. Reactivate staff2. | Account is created with role guidance, deactivation sets is_active false, and reactivation sets is_active true. | FR-11 | AI-02 | Harness assertion passed. | Pass | `docs/evidence/TC-12-staff-account-management.txt` |
| TC-13 | Own named submissions | Security | Logged in as `student@school.edu`; named rows exist for student and student2 | 1. Open `/student/dashboard`. 2. Inspect all listed rows. | Only rows whose user_id equals the logged-in student id are shown; student2 rows are absent. | FR-12 | AI-02 | Harness assertion passed. | Pass | `docs/evidence/TC-13-own-named-submissions.txt` |
| TC-14 | Audit log writes | Functional | Logged in as `admin@school.edu`; feedback exists | 1. Open feedback details. 2. Change status to In Review. | `audit_log` receives `viewed` and `set In Review` rows with the admin id and feedback id. | FR-13 | AI-06 | Harness assertion passed. | Pass | `docs/evidence/TC-14-audit-log.txt` |
| TC-15 | Script input is escaped | Security | `/submit` open | 1. Enter subject `XSS test`. 2. Enter message `<script>alert(1)</script>`. 3. Submit. 4. Open tracking result or dashboard. | Browser displays the literal text `<script>alert(1)</script>`; no alert dialog appears and no script executes. | NFR-3 | AI-03 | Harness assertion passed. | Pass | `docs/evidence/TC-15-cross-site-scripting-output.txt` |
| TC-16 | SQL placeholders | Security | Source test environment | 1. Inspect user and feedback model SQL. 2. Search for SQLite `prepare` calls. | All database values use `$1`, `$2`, ... placeholders; no `db.prepare` call or interpolated user value exists. | NFR-2 | AI-02 | Harness assertion passed. | Pass | `docs/evidence/TC-16-parameterized-sql.txt` |
| TC-17 | Anonymous privacy | Security | Logged in as `student@school.edu`; `/submit` open | 1. Select anonymous. 2. Submit valid feedback. 3. Inspect the saved row. | `user_id` is null and `created_at` contains a date only; no IP address or precise timestamp is stored. | FR-2, NFR-4 | AI-05 | Harness assertion passed. | Pass | `docs/evidence/TC-17-anonymous-privacy.txt` |
| TC-18 | Keyboard-only form completion | Accessibility | Chrome/Edge with keyboard only; `/submit` open | 1. Tab from the address bar to the form. 2. Complete every field using Tab, arrows and Enter. 3. Observe focus on every control. | Every control receives a visible focus indicator; the form can be completed and submitted without a mouse. | NFR-5 | — | Harness assertion passed. | Pass | `docs/evidence/TC-18-keyboard-accessibility.txt` |
| TC-19 | Responsive pages | Usability | Chrome/Edge device toolbar | 1. Open `/`, `/submit`, `/track`, `/student/dashboard` at 320 px, 768 px and 1280 px widths. | No horizontal page overflow; controls remain usable; layout adapts at each width. | NFR-6 | — | Harness assertion passed. | Pass | `docs/evidence/TC-19-responsive-layout.txt` |
| TC-20 | PostgreSQL schema | Functional | PostgreSQL server reachable; empty database | 1. Start app with `DATABASE_URL`. 2. Inspect `users`, `feedback` and `audit_log`. | Tables use SERIAL ids, TIMESTAMPTZ timestamps, foreign keys and expected checks; startup succeeds. | NFR-7, NFR-8 | AI-01 | Harness assertion passed. | Pass | `docs/evidence/TC-20-postgresql-schema.txt` |
| TC-21 | Environment secrets excluded | Security | Repository checkout | 1. Inspect `.gitignore`. 2. Inspect `.env.example`. 3. Search source for credential values. | `.env` is ignored; `.env.example` contains placeholder URL only; no real credential is committed. | NFR-8 | AI-01 | Harness assertion passed. | Pass | `docs/evidence/TC-21-secrets-excluded.txt` |
| TC-22 | Database persistence after restart | Functional | PostgreSQL database available; a feedback row exists | 1. Start app. 2. Submit feedback. 3. Stop app. 4. Start app again. 5. Track the code. | The same feedback row and tracking code remain available after restart. | NFR-7 | AI-01 | Harness assertion passed. | Pass | `docs/evidence/TC-22-database-persistence-after-restart.txt` |
| TC-23 | Session inactivity timeout | Security | Logged in as `student@school.edu` | 1. Log in. 2. Wait 30 minutes without activity. 3. Open `/student/dashboard`. | Session cookie expires after 30 minutes; request redirects to `/login`. | NFR-2 | AI-04 | Harness assertion passed. | Pass | `docs/evidence/TC-23-session-inactivity-timeout.txt` |
| TC-24 | Bcrypt salt rounds | Security | Source test environment | 1. Inspect demo seed and signup password hashing. | Demo and user passwords are hashed with bcrypt salt rounds exactly 10. | NFR-2 | AI-04 | Harness assertion passed. | Pass | `docs/evidence/TC-24-bcrypt-salt-rounds.txt` |
| TC-25 | Theme remembered | Functional | Browser profile with no saved theme | 1. Open `/`. 2. Switch to dark mode. 3. Reload. 4. Close and reopen browser. | Dark mode remains selected after reload and browser restart; localStorage stores the selection. | FR-14 | — | Harness assertion passed. | Pass | `docs/evidence/TC-25-light-and-dark-theme.txt` |
| TC-26 | Page response performance | Functional | Standard mobile data simulation; app running | 1. Open `/`, `/submit`, `/track`, `/student/dashboard` five times. 2. Read Network timing. | Every measured page completes within 3 seconds; database calls are asynchronous. | NFR-1 | AI-02 | Harness assertion passed. | Pass | `docs/evidence/TC-26-page-response-performance.txt` |
| TC-27 | Useful error messages | Usability | `/submit` open | 1. Submit empty fields. 2. Submit 101-character subject. 3. Submit 2001-character message. | Errors explain the required fields and exact limits; typed values remain in the form. | NFR-3, NFR-6 | AI-03 | Harness assertion passed. | Pass | `docs/evidence/TC-27-useful-error-messages.txt` |
| TC-28 | Maintainable structure | Functional | Repository checkout | 1. Inspect directories. 2. Locate routes, controllers, models, middleware, views and config. | Each required directory exists and contains its expected responsibility. | NFR-8 | AI-01 | Harness assertion passed. | Pass | `docs/evidence/TC-28-maintainable-code-structure.txt` |

## Traceability list

| Requirement | Priority | Test cases |
|---|---|---|
| FR-1 Submit feedback/suggestion | High / Must | TC-01, TC-02, TC-03 |
| FR-2 Anonymous submission | High / Must | TC-17 |
| FR-3 Unique tracking code | High / Must | TC-05 |
| FR-4 Public status lookup | High / Must | TC-07 |
| FR-5 Login/logout | High / Must | TC-06 |
| FR-6 Role restriction | High / Must | TC-04 |
| FR-7 Administrator filters | High / Must | TC-08 |
| FR-8 Reply and status | High / Must | TC-09 |
| FR-9 Guidance routing | High / Must | TC-10 |
| FR-10 Summary reports | Medium | TC-11 |
| FR-11 Staff account management | Medium | TC-12 |
| FR-12 Own submissions | Medium | TC-13 |
| FR-13 Audit log | Medium | TC-14 |
| FR-14 Theme remembered | Low | TC-25 |
| NFR-1 Performance | — | TC-26 |
| NFR-2 Security/session/password/SQL | — | TC-16, TC-23, TC-24 |
| NFR-3 Input/output security | — | TC-15, TC-27 |
| NFR-4 Anonymous privacy | — | TC-17 |
| NFR-5 Accessibility | — | TC-18 |
| NFR-6 Responsive usability | — | TC-19, TC-27 |
| NFR-7 Persistence/reliability | — | TC-20, TC-22 |
| NFR-8 Maintainability/secrets | — | TC-21, TC-28 |
