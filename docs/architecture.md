# Architecture

```text
Browser
  -> Express routes
     -> controllers / validation
        -> models
           -> PostgreSQL
  -> EJS views <- controllers
```

- `routes/` maps HTTP paths to controllers and role guards.
- `controllers/` validates input, coordinates models, and chooses a response.
- `models/` contains parameterized PostgreSQL queries.
- `middleware/` contains authentication, CSRF and async error handling.
- `views/` contains server-rendered EJS pages.
- `config/` contains database and icon configuration.
- `lib/` contains pure validation logic.
- `tests/` contains unit and route tests with an isolated test database.
- `docs/` contains deployment, architecture, schema and test evidence.
