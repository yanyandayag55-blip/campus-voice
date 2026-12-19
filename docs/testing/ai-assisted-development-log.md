# AI-Assisted Development Log

This log identifies code that an AI tool generated or substantially wrote. Test cases are written from CI3 requirements, not from implementation details.

| AI entry | Feature generated or substantially written | Files | Test case |
|---|---|---|---|
| AI-01 | PostgreSQL schema, pool, initialization and demo seeding | `config/db.js` | TC-20, TC-22 |
| AI-02 | Conversion of synchronous SQLite model calls to async PostgreSQL queries | `models/userModel.js`, `models/feedbackModel.js` | TC-16, TC-26 |
| AI-03 | Async controller and route error propagation | `controllers/*.js`, `routes/*.js`, `middleware/asyncHandler.js` | TC-01, TC-27 |
| AI-04 | Authentication session regeneration and bcrypt password handling | `controllers/authController.js` | TC-06, TC-23, TC-24 |
| AI-05 | Feedback validation, tracking-code creation, privacy and routing logic | `controllers/feedbackController.js`, `models/feedbackModel.js` | TC-02, TC-03, TC-05, TC-10, TC-17 |
| AI-06 | Reporting aggregates and audit-log writes | `models/feedbackModel.js` | TC-11, TC-14 |

AI-generated code was reviewed against CI3 and covered by the referenced test cases.
