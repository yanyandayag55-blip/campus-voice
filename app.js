const express = require('express');
const session = require('express-session');
const path = require('path');
const icon = require('./config/icons');
const csrfProtection = require('./middleware/csrf');

const isProduction = process.env.NODE_ENV === 'production';
const sessionSecret = process.env.SESSION_SECRET || (isProduction ? null : 'dev-only-secret');
if (!sessionSecret) {
  throw new Error('SESSION_SECRET is required in production.');
}

let sessionStore;
if (process.env.NODE_ENV !== 'test') {
  const PgSession = require('connect-pg-simple')(session);
  const db = require('./config/db');
  sessionStore = new PgSession({
    pool: db.pool,
    tableName: 'session',
    createTableIfMissing: true
  });
}

const app = express();
if (isProduction) app.set('trust proxy', 1);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  store: sessionStore,
  name: 'sid',
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  rolling: true, // timeout counts from last activity
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction,
    maxAge: 30 * 60 * 1000
  }
}));

app.use((req, res, next) => {
  res.locals.icon = icon;
  res.locals.path = req.path;
  res.locals.user = req.session.userId ? { id: req.session.userId, name: req.session.name, role: req.session.role } : null;
  next();
});

app.use(csrfProtection);

app.use('/', require('./routes/authRoutes'));
app.use('/', require('./routes/feedbackRoutes'));
app.use('/admin', require('./routes/adminRoutes'));
app.use('/guidance', require('./routes/adminRoutes'));
app.use('/reports', require('./routes/reportRoutes'));

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use((req, res) => res.status(404).render('error', { code: 404, message: 'That page does not exist.' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { code: 500, message: 'Something went wrong on our side.' });
});

module.exports = app;
