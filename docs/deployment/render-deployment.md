# Deploy Campus Voice to Render

Use this runbook from a clean GitHub repository. Do not paste real passwords,
database URLs or session secrets into GitHub, chat, screenshots or this file.

## 1. Prepare the repository

1. Commit all changes to `main`.
2. Run:
   ```bash
   npm test
   npm audit --audit-level=high
   ```
3. Confirm `npm test` has zero failures and `npm audit` has no high or critical
   findings.
4. Push `main` to GitHub.

## 2. Create the PostgreSQL database

1. Sign in to Render.
2. Open **New → PostgreSQL**.
3. Choose a database name such as `campus-voice-db`.
4. Select the plan approved by your instructor.
5. Create the database.
6. Copy the **Internal Database URL** for the web service. If the web service
   cannot reach the database, use the External Database URL and set `DB_SSL=true`.

Do not store the URL in the repository.

## 3. Create the web service

1. Open **New → Web Service**.
2. Connect the GitHub repository.
3. Set:
   - Runtime: **Node**
   - Branch: `main`
   - Build Command: `npm ci`
   - Start Command: `npm start`
   - Health Check Path: `/health`
4. Add these environment variables:

| Key | Value |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | Internal/External Database URL copied from Render |
| `DB_SSL` | `true` if the database requires TLS; otherwise `false` |
| `SESSION_SECRET` | Long random value generated below |

Generate `SESSION_SECRET` locally:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Paste only the output into Render's environment settings. Never commit it.

## 4. Deploy

1. Create the web service and wait for the build.
2. Open **Logs** before opening the public URL.
3. Confirm the log contains `Campus Voice listening on port`.
4. Open the public HTTPS URL.

If deployment fails, use the troubleshooting table below.

## 5. Apply the schema

The app creates tables at startup, but applying the schema explicitly provides
an auditable deployment step.

From your local machine, use the database's External Database URL:

```bash
psql "<EXTERNAL_DATABASE_URL>" -f db/schema.sql
```

If `psql` is unavailable, use Render's database shell or a PostgreSQL client.
Do not put the URL in a shell history if it contains a password; use an
environment variable or the database dashboard instead.

## 6. Smoke-test the live site

Run:

```bash
curl -i https://<your-render-name>.onrender.com/health
curl -i https://<your-render-name>.onrender.com/student/dashboard
```

Expected:

- `/health` returns `200` and `{"status":"ok"}`.
- `/student/dashboard` returns `302` or `303` with `Location: /login`.

Browser checks:

1. Register a fresh invented account.
2. Log in and confirm the role landing page.
3. Submit feedback and copy the tracking code.
4. Log out and open `/student/dashboard`; it must redirect to `/login`.
5. Log in as admin/guidance and act on the feedback; the first account must see
   the change.

Record terminal output and screenshots in
[smoke-test.md](smoke-test.md).

## 7. Verify database-backed sessions

1. Log in to the live site.
2. In Render, restart the web service.
3. Reload the protected page in the same browser.
4. The browser must remain logged in.

This works because `connect-pg-simple` stores sessions in PostgreSQL.

## 8. Rollback

1. Open the Render web service.
2. Open **Deploys**.
3. Select the previous successful deploy.
4. Choose **Rollback**.
5. Confirm `/health` returns `200`.

Database schema changes are not rolled back automatically. Restore the previous
schema only from a reviewed migration/backup.

## Troubleshooting

| Symptom | Check |
|---|---|
| No open port / restart loop | `PORT` must be supplied by Render; `server.js` reads `process.env.PORT` |
| Database connection refused | Use the correct Internal Database URL and database network settings |
| Password authentication failed | Retype `DATABASE_URL`; check for trailing spaces |
| TLS required | Set `DB_SSL=true` |
| Login disappears after restart | Confirm `NODE_ENV=production`, `DATABASE_URL`, and `SESSION_SECRET` |
| 403 on every form | Confirm the PostgreSQL session table exists and the secret is stable |
| `ER_NO_SUCH_TABLE` / missing table | Apply `db/schema.sql` to the managed database |
| Module missing only on Render | Run `npm install <package>` locally and commit `package-lock.json` |
