const { validateFeedback } = require('../lib/validation');

describe('validateFeedback', () => {
  it('accepts a valid feedback', () => {
    const result = validateFeedback({
      type: 'Feedback',
      category: 'General Suggestion',
      subject: 'Library hours',
      message: 'Please extend library hours.',
      urgency: 'Medium'
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('rejects an unknown category', () => {
    const result = validateFeedback({
      type: 'Feedback', category: 'Diploma', subject: 'Test', message: 'Test', urgency: 'Low'
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Choose a category from the list.');
  });

  it.each([
    ['empty', false, ''],
    ['one character', false, 'S'],
    ['four characters', false, 'S'.repeat(4)],
    ['exact minimum', true, 'S'.repeat(5)],
    ['exact maximum', true, 'S'.repeat(100)],
    ['one past maximum', false, 'S'.repeat(101)]
  ])('subject %s -> valid: %s', (_label, expected, subject) => {
    const result = validateFeedback({
      type: 'Feedback', category: 'General Suggestion', subject, message: 'Test!', urgency: 'Low'
    });
    expect(result.valid).toBe(expected);
  });

  it.each([
    ['empty', false, ''],
    ['one character', false, 'M'],
    ['four characters', false, 'M'.repeat(4)],
    ['exact minimum', true, 'M'.repeat(5)],
    ['exact maximum', true, 'M'.repeat(2000)],
    ['one past maximum', false, 'M'.repeat(2001)]
  ])('message %s -> valid: %s', (_label, expected, message) => {
    const result = validateFeedback({
      type: 'Feedback', category: 'General Suggestion', subject: 'Test!', message, urgency: 'Low'
    });
    expect(result.valid).toBe(expected);
  });

  it('accepts ñ and apostrophes', () => {
    const result = validateFeedback({
      type: 'Suggestion',
      category: 'General Suggestion',
      subject: "Peñafrancia O'Brien",
      message: 'A ñ and O’Brien request.',
      urgency: 'Low'
    });
    expect(result.valid).toBe(true);
  });

  it('trims surrounding whitespace', () => {
    const result = validateFeedback({
      type: ' Feedback ',
      category: ' General Suggestion ',
      subject: ' Library hours ',
      message: ' Please extend hours. ',
      urgency: ' Medium '
    });
    expect(result.value.subject).toBe('Library hours');
    expect(result.value.message).toBe('Please extend hours.');
  });

  it('handles missing body without throwing', () => {
    expect(validateFeedback().valid).toBe(false);
  });

  it('rejects unknown type and urgency', () => {
    const result = validateFeedback({
      type: 'Complaint', category: 'General Suggestion', subject: 'Test', message: 'Test', urgency: 'Urgent'
    });
    expect(result.errors).toContain('Choose Feedback or Suggestion.');
    expect(result.errors).toContain('Choose an urgency level from the list.');
  });
});
