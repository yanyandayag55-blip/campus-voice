const crypto = require('crypto');

function csrfProtection(req, res, next) {
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }
  res.locals.csrfToken = req.session.csrfToken;

  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();

  const supplied = req.body && req.body._csrf;
  const expected = req.session.csrfToken;
  if (
    typeof supplied !== 'string' ||
    supplied.length !== expected.length ||
    !crypto.timingSafeEqual(Buffer.from(supplied), Buffer.from(expected))
  ) {
    return res.status(403).render('error', {
      code: 403,
      message: 'Your form token is invalid. Refresh the page and try again.'
    });
  }
  next();
}

module.exports = csrfProtection;
