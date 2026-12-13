// validate checks values against a schema such as
//   { email: [{ rule: 'required' }, { rule: 'email' }] }
// and returns an object mapping each invalid field to its error messages.
export function validate(values, schema) {
  const errors = {};

  for (const [field, rules] of Object.entries(schema)) {
    const value = values[field];

    for (const r of rules) {
      let message = null;

      switch (r.rule) {
        case 'required':
          if (value === undefined || value === null || String(value).trim() === '') {
            message = 'is required';
          }
          break;
        case 'minLength':
          if (typeof value === 'string' && value.length < r.value) {
            message = `must be at least ${r.value} characters`;
          }
          break;
        case 'email':
          if (value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) {
            message = 'must be an email address';
          }
          break;
        case 'oneOf':
          if (value && !r.value.includes(value)) {
            message = `must be one of ${r.value.join(', ')}`;
          }
          break;
        case 'matches':
          if (value !== values[r.value]) {
            message = `must match ${r.value}`;
          }
          break;
        default:
          throw new Error(`unknown validation rule "${r.rule}"`);
      }

      if (message) {
        (errors[field] ??= []).push(`${field} ${message}`);
      }
    }
  }
  return errors;
}
