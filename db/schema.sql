DROP TABLE IF EXISTS audit_log;
DROP TABLE IF EXISTS feedback;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('student','teacher','admin','guidance')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE feedback (
  id SERIAL PRIMARY KEY,
  tracking_code TEXT NOT NULL UNIQUE,
  user_id INTEGER REFERENCES users(id),
  type TEXT NOT NULL DEFAULT 'Feedback',
  category TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  urgency TEXT NOT NULL DEFAULT 'Low',
  status TEXT NOT NULL DEFAULT 'Pending',
  assigned_to TEXT NOT NULL DEFAULT 'admin',
  response TEXT,
  responded_by INTEGER REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL,
  resolved_at TIMESTAMPTZ
);

CREATE TABLE audit_log (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  action TEXT NOT NULL,
  feedback_id INTEGER REFERENCES feedback(id),
  at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
