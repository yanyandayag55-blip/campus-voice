const Feedback = require('../models/feedbackModel');
const { CATEGORIES, URGENCY, TYPES, validateFeedback } = require('../lib/validation');

exports.landing = (req, res) => res.render('home');

exports.form = (req, res) => res.render('submit', { errors: [], v: {}, CATEGORIES, URGENCY, TYPES });

exports.submit = async (req, res) => {
  const result = validateFeedback(req.body);
  const { value: v, errors } = result;
  if (!result.valid) return res.status(422).render('submit', { errors, v, CATEGORIES, URGENCY, TYPES });

  // anonymous = never attach a user id, even when logged in
  const userId = !v.anonymous && req.session.userId ? req.session.userId : null;
  const code = await Feedback.create({ userId, type: v.type, category: v.category, subject: v.subject, message: v.message, urgency: v.urgency });
  req.session.submittedCode = code;
  res.redirect(303, '/submit/success');
};

exports.success = (req, res) => {
  const code = req.session.submittedCode;
  if (!code) return res.redirect('/submit');
  delete req.session.submittedCode;
  res.render('success', { code });
};

exports.trackForm = async (req, res) => {
  const code = (req.query.code || '').trim().toUpperCase();
  if (!code) return res.render('track', { item: null, searched: false, code: '' });
  const item = await Feedback.findByCode(code);
  res.render('track', { item, searched: true, code });
};

exports.studentDashboard = async (req, res) =>
  res.render('student-dashboard', { items: await Feedback.byUser(req.session.userId) });

exports.studentFeedback = async (req, res) => {
  const item = await Feedback.findByIdForUser(req.params.id, req.session.userId);
  if (!item) {
    return res.status(404).render('error', { code: 404, message: 'That feedback does not exist.' });
  }
  res.render('student-feedback', { item });
};

exports.CATEGORIES = CATEGORIES;
