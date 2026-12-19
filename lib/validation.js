const CATEGORIES = ['Academics', 'Facilities', 'Safety', 'Bullying / Well-being', 'Teacher Concern', 'Canteen', 'Extracurriculars', 'General Suggestion', 'Others'];
const URGENCY = ['Low', 'Medium', 'High'];
const TYPES = ['Feedback', 'Suggestion'];

function validateFeedback(body = {}) {
  const value = {
    type: String(body.type || '').trim(),
    category: String(body.category || '').trim(),
    subject: String(body.subject || '').trim(),
    message: String(body.message || '').trim(),
    urgency: String(body.urgency || '').trim(),
    anonymous: body.anonymous === true || body.anonymous === 'on'
  };
  const errors = [];

  if (!value.category || !value.subject || !value.message) {
    errors.push('Please fill in all required fields.');
  }
  if (value.category && !CATEGORIES.includes(value.category)) {
    errors.push('Choose a category from the list.');
  }
  if (!TYPES.includes(value.type)) {
    errors.push('Choose Feedback or Suggestion.');
  }
  if (!URGENCY.includes(value.urgency)) {
    errors.push('Choose an urgency level from the list.');
  }
  if (value.subject && (value.subject.length < 5 || value.subject.length > 100)) {
    errors.push('Subject must be 5–100 characters.');
  }
  if (value.message && (value.message.length < 5 || value.message.length > 2000)) {
    errors.push('Message must be 5–2000 characters.');
  }

  return { valid: errors.length === 0, errors, value };
}

module.exports = { CATEGORIES, URGENCY, TYPES, validateFeedback };
