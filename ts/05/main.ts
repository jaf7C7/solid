import { Checkout } from './checkout.ts';
import { container } from './container.ts';
import { ConsoleMailer, ConsolePayments, MemoryStock } from './services.ts';

const order = { customer: 'cus_ada', email: 'ada@example.com', sku: 'KETTLE', qty: 1, unitPence: 3499 };

console.log('web app:');
container.register('stock', new MemoryStock({ KETTLE: 3 }));
container.register('payments', new ConsolePayments());
container.register('mailer', new ConsoleMailer());
console.log(' ', new Checkout().placeOrder(order));
console.log(' ', new Checkout().placeOrder({ ...order, qty: 5 }));

// The nightly batch job sets up only the services it thinks it needs.
console.log('batch job:');
container.reset();
container.register('stock', new MemoryStock({ KETTLE: 3 }));
container.register('payments', new ConsolePayments());
try {
  console.log(' ', new Checkout().placeOrder(order));
} catch (err) {
  console.log('  error:', (err as Error).message);
}
