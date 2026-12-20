if (process.env.NODE_ENV === 'test') {
  module.exports = require('../tests/setup/test-db');
} else {
  const bcrypt = require('bcrypt');
  const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
});

async function initialize() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required. Copy .env.example to .env and configure PostgreSQL.');
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('student','teacher','admin','guidance')),
      is_active BOOLEAN NOT NULL DEFAULT TRUE
    );
    CREATE TABLE IF NOT EXISTS feedback (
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
    CREATE TABLE IF NOT EXISTS audit_log (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id),
      action TEXT NOT NULL,
      feedback_id INTEGER REFERENCES feedback(id),
      at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const { rows } = await pool.query('SELECT COUNT(*)::INTEGER AS count FROM users');
  if (rows[0].count === 0) {
    const hash = bcrypt.hashSync('password123', 10);
    await pool.query(`
      INSERT INTO users (name,email,password_hash,role)
      VALUES
        ('Ana Admin','admin@school.edu',$1,'admin'),
        ('Gina Guidance','guidance@school.edu',$1,'guidance'),
        ('Sam Student','student@school.edu',$1,'student'),
        ('Tess Teacher','teacher@school.edu',$1,'teacher')
      ON CONFLICT (email) DO NOTHING
    `, [hash]);
    console.log('Seeded demo accounts (password: password123)');
  }
}

  module.exports = {
    initialize,
    query: (text, params) => pool.query(text, params),
    pool
  };
}
