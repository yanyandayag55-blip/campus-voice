const r = require('express').Router();
const { isStaff } = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');
r.get('/', isStaff, asyncHandler(require('../controllers/adminController').reports));
module.exports = r;
