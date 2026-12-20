# Round 2 Critique Draft

Status: **Blocked on the counterpart repository/live URL**

No counterpart repository URL or live URL was supplied. No system attack was
performed and no findings were invented.

## 30-minute attack plan

1. Edit IDs in protected URLs and confirm cross-account access is denied.
2. Save a form locally, remove `_csrf`, point it to the live URL, and submit.
3. Submit over-long input to every text and number field.
4. Submit `<script>alert(1)</script>` in every text field.
5. Try `' OR 1=1 --` at login.
6. Open every privileged URL as an ordinary user.
7. Check whether each item in the counterpart's Round 1 critique was fixed.

## Finding template

For every real finding, record all five items:

| Field | Content |
|---|---|
| Finding | Short, neutral title |
| Steps | Exact steps and input |
| Result | Exact response or screenshot |
| Violates | Requirement, checklist item or security principle |
| Severity | Critical / Major / Minor / Trivial |
| Recommendation | Concrete fix |

No findings are recorded because the counterpart system was not supplied.
