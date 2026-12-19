# Mutation Check

Every mutation was restored after its test run.

| ID | Deliberate change | Failing test | Red evidence |
|---|---|---|---|
| M1 | `value.subject.length < 5` -> `value.subject.length < 3` | "subject four characters" | `docs/testing/mutation-red-M1.txt` |
| M2 | `WHERE f.id = $1 AND f.user_id = $2` -> `WHERE f.id = $1 OR f.user_id = $2` | "student s2 cannot read request 7" | `docs/testing/mutation-red-M2.txt` |
| M3 | `const guard = (req, res, next) => (req.baseUrl === '/guidance' ? isGuidance : isAdmin)(req, res, next);` -> `const guard = (req, res, next) => next();` | "a student is refused the admin dashboard" | `docs/testing/mutation-red-M3.txt` |
