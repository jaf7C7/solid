import { validate } from './validate.js';

const signup = {
  email: [{ rule: 'required' }, { rule: 'email' }],
  password: [{ rule: 'required' }, { rule: 'minLength', value: 10 }],
  confirm: [{ rule: 'matches', value: 'password' }],
  plan: [{ rule: 'oneOf', value: ['free', 'pro', 'team'] }],
};

const attempts = [
  { email: 'ada@example.com', password: 'analytical-engine', confirm: 'analytical-engine', plan: 'pro' },
  { email: 'not-an-email', password: 'short', confirm: 'shorter', plan: 'enterprise' },
  { password: '' },
];

for (const values of attempts) {
  console.log(JSON.stringify(validate(values, signup)));
}

console.log('--- delivery form');
const delivery = {
  name: [{ rule: 'required' }],
  postcode: [{ rule: 'required' }, { rule: 'ukPostcode' }],
};
try {
  console.log(JSON.stringify(validate({ name: 'Ada', postcode: 'SW1A 1AA' }, delivery)));
} catch (err) {
  console.log('error:', err.message);
}
