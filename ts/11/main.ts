import { renderButton } from './button.ts';
import type { AppContext } from './context.ts';

const messages: Record<string, string> = { 'cart.checkout': 'Checkout', 'cart.continue': 'Keep shopping' };

// The running app's context.
const app: AppContext = {
  user: { id: 'u1', name: 'Ada', locale: 'en-GB', roles: ['customer'] },
  theme: { primary: '#0b57d0', radiusPx: 6, font: 'Inter' },
  router: { current: '/cart', navigate: () => {} },
  i18n: { t: (key) => messages[key] ?? key },
  flags: { newCheckout: true },
  analytics: { track: () => {} },
};

console.log(renderButton({ ...app, label: 'cart.checkout' }));
console.log(renderButton({ ...app, label: 'cart.continue', variant: 'secondary' }));

// The order-confirmation email has no user session, router or analytics, but
// it uses the same button. Everything else has to be faked to render it.
const email: AppContext = {
  user: { id: '', name: '', locale: 'en-GB', roles: [] },
  theme: { primary: '#0b57d0', radiusPx: 0, font: 'Arial' },
  router: { current: '', navigate: () => {} },
  i18n: { t: () => 'Track your order' },
  flags: {},
  analytics: { track: () => {} },
};
console.log(renderButton({ ...email, label: 'email.track' }));
