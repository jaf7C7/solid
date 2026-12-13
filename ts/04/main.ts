import { InMemoryGateway } from './gateway.ts';
import { type Subscription, SubscriptionRenewer } from './renewer.ts';

const gateway = new InMemoryGateway();
const subs: Subscription[] = [];
for (const [email, card, renewsOn, failedAttempts] of [
  ['ada@example.com', 'tok_4242', '2026-03-01', 0],
  ['bob@example.com', 'tok_0002', '2026-03-03', 0],
  ['cy@example.com', 'tok_0002', '2026-02-20', 2],
  ['dee@example.com', 'tok_4242', '2026-03-28', 0],
] as const) {
  const customerId = gateway.createCustomer(email);
  gateway.attachCard(customerId, card);
  subs.push({ customerId, plan: 'pro', pricePence: 1500, renewsOn, failedAttempts, status: failedAttempts ? 'past_due' : 'active' });
}

const renewer = new SubscriptionRenewer(gateway);
for (const line of renewer.renewDue(subs, '2026-03-05')) {
  console.log(line);
}
