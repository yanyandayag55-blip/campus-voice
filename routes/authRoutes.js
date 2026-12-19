const r = require('express').Router();
const c = require('../controllers/authController');
const asyncHandler = require('../middleware/asyncHandler');
r.get('/login', asyncHandler(c.loginForm));
r.post('/login', asyncHandler(c.login));
r.get('/signup', asyncHandler(c.signupForm));
r.post('/signup', asyncHandler(c.signup));
r.post('/logout', asyncHandler(c.logout));
module.exports = r;
