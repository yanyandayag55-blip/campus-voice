# Triage Exercise

The 15 handout defects are ordered below for a 16-hour fix window. The running total is shown after each defect. The line is drawn where the window ends.

| Order | ID | Severity | Priority | Estimate (h) | Running total | Decision |
|---:|---|---|---|---:|---:|---|
| 1 | H-01 | Critical | P1 | 2 | 2 | Fix |
| 2 | H-04 | Critical | P1 | 1 | 3 | Fix |
| 3 | H-05 | Critical | P1 | 2 | 5 | Fix |
| 4 | H-11 | Critical | P1 | 1 | 6 | Fix |
| 5 | H-12 | Critical | P1 | 1 | 7 | Fix |
| 6 | H-09 | Major | P2 | 4 | 11 | Fix |
| 7 | H-03 | Major | P2 | 3 | 14 | Fix |
| 8 | H-07 | Major | P2 | 1.5 | 15.5 | Fix |
| 9 | H-10 | Major | P2 | 0.5 | 16 | Fix |
| --- | **16-hour line** | --- | --- | --- | --- | --- |
| 10 | H-14 | Minor | P3 | 2 | 18 | Defer |
| 11 | H-13 | Minor | P3 | 1 | 19 | Defer |
| 12 | H-08 | Minor | P3 | 2 | 21 | Defer |
| 13 | H-06 | Minor | P3 | 1.5 | 22.5 | Defer |
| 14 | H-02 | Trivial | P4 | 0.25 | 22.75 | Defer |
| 15 | H-15 | Minor | P3 | 5 | 27.75 | Defer |

## Deferral justification

- H-14: defer the UTC display mismatch because it is a minor display issue and the showcase is not blocked.
- H-13: defer the phone table overflow because it is a usability issue with a workaround on a small screen.
- H-08: defer Excel encoding because it affects only CSV export and has a workaround.
- H-06: defer the colour-only status because text remains available elsewhere and there is no data or main-function loss.
- H-02: defer the typo because it is cosmetic and does not block any workflow.
- H-15: defer bulk import because the feature is not shown at the showcase and is planned for next semester.

These deferrals should be listed in README Known issues for Laboratory 16.
