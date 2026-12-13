import { createHmac, timingSafeEqual } from 'node:crypto';

const STATUS_FOR_EVENT = {
  'invoice.paid': 'active',
  'invoice.payment_failed': 'past_due',
  'customer.subscription.deleted': 'cancelled',
};

const MAX_FAILED_PAYMENTS = 3;

export class BillingWebhook {
  constructor(secret, subscriptions) {
    this.secret = secret;
    this.subscriptions = subscriptions;
  }

  // handle processes one webhook request from the payment provider and returns
  // the HTTP response to send back.
  handle(rawBody, headers) {
    const expected = createHmac('sha256', this.secret).update(rawBody).digest('hex');
    const given = headers['x-signature'] ?? '';
    if (given.length !== expected.length || !timingSafeEqual(Buffer.from(given), Buffer.from(expected))) {
      return { status: 401, body: 'invalid signature' };
    }

    let event;
    try {
      event = JSON.parse(rawBody);
    } catch {
      return { status: 400, body: 'invalid JSON' };
    }
    const customerId = event?.data?.object?.customer;
    const newStatus = STATUS_FOR_EVENT[event?.type];
    if (!customerId || !newStatus) {
      return { status: 202, body: 'ignored' };
    }

    const sub = this.subscriptions.get(customerId) ?? { status: 'trialing', failedPayments: 0 };
    if (sub.status === 'cancelled') {
      return { status: 409, body: 'subscription already cancelled' };
    }
    if (newStatus === 'past_due') {
      sub.failedPayments += 1;
      sub.status = sub.failedPayments >= MAX_FAILED_PAYMENTS ? 'cancelled' : 'past_due';
    } else {
      sub.status = newStatus;
      sub.failedPayments = 0;
    }
    this.subscriptions.set(customerId, sub);

    return { status: 200, body: JSON.stringify({ customer: customerId, ...sub }) };
  }
}
