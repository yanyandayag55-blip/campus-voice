# Campus Voice

Campus Voice is a school feedback and suggestion system for students, teachers,
administrators and guidance counselors.

## Live deployment

Live URL: https://campus-voice-w3mx.onrender.com/

## Technology

- Node.js / Express
- PostgreSQL (`pg`)
- EJS server-rendered views
- Express sessions with PostgreSQL-backed storage
- bcrypt password hashing
- Vitest and Supertest

## Clean-clone setup

1. Install Node.js 20 or later.
2. Clone the repository and enter it:
   ```bash
   git clone <repository-url>
   cd campus-voice
   ```
3. Install dependencies:
   ```bash
   npm ci
   ```
4. Create a PostgreSQL database named `campus_voice`.
5. Copy `.env.example` to `.env`.
6. Set `DATABASE_URL` to the database connection string and set a long
   `SESSION_SECRET`.
7. Start the app:
   ```bash
   npm start
   ```
8. Open `http://localhost:3000`.

The app creates the application tables when it starts.

## Environment variables

| Variable | Required | Purpose |
|---|---:|---|
| `NODE_ENV` | Yes | `development`, `test`, or `production` |
| `PORT` | No | Listening port; Render supplies this automatically |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `DB_SSL` | No | Set `true` when PostgreSQL requires TLS |
| `SESSION_SECRET` | Yes | Long random secret used to sign sessions |

Never commit `.env` or a real secret.

## Database

The application uses PostgreSQL. Tables are created by `config/db.js` at startup.
The schema is documented in [docs/schema.md](docs/schema.md).

For a fresh managed database, apply `db/schema.sql` once. The application
initialization also creates tables, but applying the schema explicitly makes
the deployment step visible and repeatable.

## Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page |
| `/submit` | Public | Submit feedback or suggestion |
| `/track` | Public | Look up a tracking code |
| `/login`, `/signup` | Public | Authentication |
| `/student/dashboard` | Student/teacher | Own submissions |
| `/admin/dashboard` | Admin | General feedback dashboard |
| `/guidance/dashboard` | Guidance | Safety/well-being dashboard |
| `/reports` | Admin/guidance | Summary reports |
| `/admin/users` | Admin | User management |
| `/health` | Public | Deployment health check |

## Testing

```bash
cp .env.test.example .env.test
npm test
npm run test:mutations
```

The test database is isolated and reset before every run.

## Render deployment

Follow [docs/deployment/render-deployment.md](docs/deployment/render-deployment.md).
It includes the exact Render settings, environment variables, schema step,
health check, smoke tests, and rollback steps.

## Known issues

- A live Render URL and clean-clone signature are pending the actual deployment
  and another-group review.
- The test database uses `pg-mem`; PostgreSQL-specific behavior should still be
  verified against the managed database during smoke testing.
- Round 2 evidence is pending: the Round 1 critique text, two unaided intended-user
  sessions, and the counterpart repository/live URL were not supplied.

## AI-use disclosure

AI tools assisted with boilerplate, test setup and documentation. The team
reviewed the generated logic and validated it with automated tests.

## License

MIT
