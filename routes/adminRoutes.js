// Mounted twice in app.js: /admin (admin role) and /guidance (guidance role)
const r = require('express').Router();
const c = require('../controllers/adminController');
const { isAdmin, isGuidance } = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const guard = (req, res, next) => (req.baseUrl === '/guidance' ? isGuidance : isAdmin)(req, res, next);
r.use(guard);
r.get('/dashboard', asyncHandler(c.dashboard));
r.get('/feedback/:id', asyncHandler(c.details));
r.post('/feedback/:id/respond', asyncHandler(c.respond));

// user management is admin-only
r.get('/users', asyncHandler((req, res, next) => req.baseUrl === '/admin' ? c.users(req, res, next) : next()));
r.post('/users', asyncHandler((req, res, next) => req.baseUrl === '/admin' ? c.addUser(req, res, next) : next()));
r.post('/users/:id/toggle', asyncHandler((req, res, next) => req.baseUrl === '/admin' ? c.toggleUser(req, res, next) : next()));
module.exports = r;
