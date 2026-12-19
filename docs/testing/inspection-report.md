# Source Code Inspection Report

Repository inspected: local `yanyandayag55-blip/campus-voice` worktree

Commit: current uncommitted worktree (no counterpart repository URL supplied)

Module(s): `routes/feedbackRoutes.js`, `controllers/feedbackController.js`, `models/feedbackModel.js`, `middleware/csrf.js`, `config/db.js`

Date: 2026-12-19

Duration: 35 minutes

Author / Reader / Inspector / Recorder / Moderator: local self-inspection by Copilot; no counterpart group was available.

## Scope and limitation

Activity 2 asks for inspection of a counterpart group's repository. No counterpart repository URL was supplied, so it was not possible to inspect another group or open GitHub issues for their findings. This report records a local source inspection instead and does not invent counterpart evidence.

## Checklist

| Finding | Location | Checklist item | Severity | Description | Evidence |
|---|---|---|---|---|---|
| — | — | 1 — parameterized SQL | — | All model values use PostgreSQL `$1`, `$2`, ... placeholders. | `models/userModel.js`, `models/feedbackModel.js` |
| — | — | 2 — escaped output | — | Views use `<%= %>` for user values; generated icon markup is intentionally unescaped. | `views/*.ejs` |
| — | — | 3 — server validation | — | The main feedback form uses the pure `validateFeedback` function on the server. | `lib/validation.js`, `controllers/feedbackController.js` |
| — | — | 4 — role and ownership | — | Protected routes use role middleware; student detail lookup uses `WHERE f.id = $1 AND f.user_id = $2`. | `middleware/auth.js`, `routes/feedbackRoutes.js`, `models/feedbackModel.js` |
| — | — | 5 — error handling | — | Async route handlers forward errors to the Express error middleware. | `middleware/asyncHandler.js`, `app.js` |
| — | — | 6 — secrets | — | `.env` and `.env.test` are ignored; example files contain placeholders only. | `.gitignore`, `.env.example`, `.env.test.example` |
| — | — | 7 — names and dead code | — | Route, controller and model names describe their responsibility; no dead code was identified in the inspected module. | inspected files |
| — | — | 8 — function size | — | Inspected functions are short and perform one responsibility. | inspected files |
| — | — | 9 — AI-generated sections | — | AI-assisted sections are identified in the Activity 1 log and covered by automated tests. | `docs/testing/ai-assisted-development-log.md` |
| — | — | 10 — traceability | — | CI3 requirements map to automated test cases and source paths. | `docs/testing/test-cases.md`, `tests/*.test.js` |

## Summary

Critical 0 · Major 0 · Minor 0 · Trivial 0

Recommendation: Accept for local use. Re-inspect when the counterpart repository URL is supplied.

## GitHub issue status

No counterpart findings were received, therefore no GitHub issues were opened. This is not a substitute for the counterpart inspection in the original handout.
