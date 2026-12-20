# Round 2 Sprint Review Outline

## 1. Planned vs delivered (3 minutes)

- Weeks 11–17 plan: PostgreSQL conversion, automated tests, deployment,
  documentation and evidence.
- Delivered: PostgreSQL app, 28 automated tests, live Render URL,
  database-backed sessions, CSRF protection and deployment documents.

## 2. Not delivered and why (3 minutes)

- Round 1 critique-to-change rows: original critique was not supplied.
- UAT: two real intended users were not supplied or recruited.
- Counterpart critique: counterpart repository/live URL was not supplied.

## 3. Critique-to-change table (4 minutes)

Walk through [critique-to-change.md](critique-to-change.md) row by row.
State that no actual rows can be claimed until the original critique is
available.

## 4. UAT results (2 minutes)

State that UAT was not run. Explain that no participant result is fabricated.

## 5. Known issues and highest risk (2 minutes)

- Highest risk: a real managed PostgreSQL database and live browser flow must
  still be verified.
- Known issue: UAT/counterpart evidence remains pending.

## 6. Live fix (1 minute)

Show the live `/health` response and protected-page redirect.
