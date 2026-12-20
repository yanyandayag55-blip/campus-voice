# TURNOVER NOTE — Campus Voice

Written: 2026-12-19

## 1. Accounts

Record the people who hold the Render, PostgreSQL, GitHub and domain accounts.
Transfer ownership through the host's account/team settings; never share
passwords in this file.

## 2. Secrets

Store `DATABASE_URL` and `SESSION_SECRET` only in Render environment settings.
To rotate `SESSION_SECRET`, generate a new 96-character hex value, replace it
in Render, and redeploy. Existing sessions will be invalidated.

## 3. When it fails

Check in this order:

1. Render status page
2. Web service logs
3. `/health`
4. PostgreSQL connection and `DATABASE_URL`
5. `DB_SSL`
6. `SESSION_SECRET`

## 4. Backups

Use the managed PostgreSQL backup/restore feature provided by Render. Record
the backup location and the date of the last restore test here after deployment.

## 5. Known issues

See the README Known issues section.

## 6. Next steps

1. Complete the live Render deployment and smoke test.
2. Obtain a clean-clone test signature from another group.
3. Add the live URL and deployment commit to this record.
