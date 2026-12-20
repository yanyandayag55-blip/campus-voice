# Round 2 Live Smoke Evidence

Live URL: https://campus-voice-w3mx.onrender.com/

Date: 2026-12-20

## `/health`

Command:

```bash
curl --max-time 10 -i https://campus-voice-w3mx.onrender.com/health
```

Result:

```text
HTTP/1.1 200 OK
{"status":"ok"}
```

## Protected page

Command:

```bash
curl --max-time 10 -i https://campus-voice-w3mx.onrender.com/student/dashboard
```

Result:

```text
HTTP/1.1 302 Found
location: /login
```

Browser checks still required:

- Register a fresh invented account
- Log in
- Submit feedback and receive a tracking code
- Act on the record with a privileged account
- Log out and reopen a protected page
