# Live Smoke Test

Status: Pending actual Render deployment.

Fill this file after deployment. Do not include passwords or database URLs.

## Terminal checks

### `/health`

Command:

```bash
curl -i https://<render-url>/health
```

Expected: `HTTP/1.1 200` and `{"status":"ok"}`.

### Protected page

Command:

```bash
curl -i https://<render-url>/student/dashboard
```

Expected: `302` or `303` with `Location: /login`.

## Browser checks

| Check | Result | Evidence |
|---|---|---|
| Register fresh account | Pending | Screenshot |
| Log in | Pending | Screenshot |
| Submit feedback | Pending | Screenshot |
| Privileged role acts on record | Pending | Screenshot |
| Log out and reopen protected page | Pending | Screenshot |

Add one screenshot per browser check under `docs/deployment/`.
