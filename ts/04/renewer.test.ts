import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Charge, PaymentGateway } from './gateway.ts';
import { type Subscription, SubscriptionRenewer } from './renewer.ts';

class FakeGateway implements PaymentGateway {
  declines = new Set<string>();
  charged: string[] = [];

  charge(customerId: string, amountPence: number): Charge {
    this.charged.push(customerId);
    return { id: 'ch_1', customerId, amountPence, status: this.declines.has(customerId) ? 'failed' : 'succeeded' };
  }

  createCustomer(): string {
    throw new Error('not used');
  }
  attachCard(): void {
    throw new Error('not used');
  }
  authorise(): string {
    throw new Error('not used');
  }
  capture(): Charge {
    throw new Error('not used');
  }
  voidAuthorisation(): void {
    throw new Error('not used');
  }
  refund(): void {
    throw new Error('not used');
  }
  listDisputes(): string[] {
    throw new Error('not used');
  }
}

const sub = (customerId: string, renewsOn: string, failedAttempts = 0): Subscription => ({
  customerId,
  plan: 'pro',
  pricePence: 1500,
  renewsOn,
  failedAttempts,
  status: failedAttempts ? 'past_due' : 'active',
});

test('renews due subscriptions and cancels after three failures', () => {
  const gateway = new FakeGateway();
  gateway.declines.add('cus_b');
  const subs = [sub('cus_a', '2026-03-01'), sub('cus_b', '2026-03-01', 2), sub('cus_c', '2026-04-01')];

  new SubscriptionRenewer(gateway).renewDue(subs, '2026-03-05');

  assert.deepEqual(gateway.charged, ['cus_a', 'cus_b']);
  assert.equal(subs[0].renewsOn, '2026-04-01');
  assert.equal(subs[1].status, 'cancelled');
});
