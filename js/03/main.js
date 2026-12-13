import { Experiments } from './experiments.js';

const experiments = new Experiments([
  {
    name: 'checkout-button',
    running: true,
    variants: [
      { name: 'control', weight: 50 },
      { name: 'green', weight: 50 },
      { name: 'retired', weight: 0 },
    ],
  },
  {
    name: 'new-onboarding',
    running: false,
    variants: [
      { name: 'control', weight: 10 },
      { name: 'wizard', weight: 90 },
    ],
  },
]);

// Which variant any one user gets is random, so only properties that hold on
// every run are printed.
const users = Array.from({ length: 10000 }, (_, i) => `user-${i}`);
const first = users.map((u) => experiments.variantFor('checkout-button', u));
const again = users.map((u) => experiments.variantFor('checkout-button', u));
const share = first.filter((v) => v === 'control').length / users.length;

console.log('assignments are sticky:', first.every((v, i) => v === again[i]));
console.log('only live variants used:', first.every((v) => v === 'control' || v === 'green'));
console.log('control share within 45-55%:', share > 0.45 && share < 0.55);
console.log('stopped experiment serves control:', users.every((u) => experiments.variantFor('new-onboarding', u) === 'control'));

try {
  experiments.variantFor('dark-mode', 'user-1');
} catch (err) {
  console.log('error:', err.message);
}
