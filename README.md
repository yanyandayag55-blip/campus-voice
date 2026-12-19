# Campus Voice: School Feedback and Suggestion System

Team: Francis Adrian Dayag, Aljhune Undecimo, Gabriel Ibo

## Install
```bash
npm install
cp .env.example .env     # then set SESSION_SECRET and DATABASE_URL
npm start                # http://localhost:3000
```
Create a PostgreSQL database, set `DATABASE_URL` to its connection string, and
run the app. Tables and demo accounts are created automatically on first run.

## Automated tests

```bash
cp .env.test.example .env.test
npm test
npm run test:mutations
```

Vitest uses a separate PostgreSQL-compatible in-memory test database and resets
it before every run. It does not use the development database. The test suite
contains unit tests, route/integration tests, CSRF/session checks and ownership
checks. `npm run test:mutations` deliberately breaks three behaviors, proves that
tests catch each one, and restores every file afterward.

## Test accounts (password for all: `password123`)
| Role | Email |
|---|---|
| Admin | admin@school.edu |
| Guidance | guidance@school.edu |
| Student | student@school.edu |
| Teacher | teacher@school.edu |

## Features
Sliding login / sign-up page (students and teachers can self-register), fixed left sidebar, royal blue and golden yellow neumorphic theme with page animations, logo watermark on student, teacher and guidance dashboards, anonymous or identified submission, tracking codes, admin dashboard with filters and replies, Guidance routing for Safety and Bullying/Well-being, reports, user management, bcrypt + session login (30-minute timeout), role guards, server-side validation, light/dark mode.

## Quick tests
- Log in as student, open `/admin/dashboard` → 403.
- Log out, open `/student/dashboard` → redirected to `/login`.
- Submit an empty form → error, nothing saved.
- Submit feedback, restart the server → it is still there.
- Message `<script>alert(1)</script>` → shown as plain text.

## AI disclosure
AI tools were used to help generate boilerplate code and CSS. The team reviewed and tested all logic.

## License
MIT
