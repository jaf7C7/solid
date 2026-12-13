import type { PaymentGateway } from './gateway.ts';

export interface Subscription {
  customerId: string;
  plan: string;
  pricePence: number;
  renewsOn: string;
  failedAttempts: number;
  status: 'active' | 'past_due' | 'cancelled';
}

const MAX_ATTEMPTS = 3;

// SubscriptionRenewer charges subscriptions that are due and updates them.
export class SubscriptionRenewer {
  private gateway: PaymentGateway;

  constructor(gateway: PaymentGateway) {
    this.gateway = gateway;
  }

  renewDue(subscriptions: Subscription[], today: string): string[] {
    const log: string[] = [];
    for (const sub of subscriptions) {
      if (sub.status === 'cancelled' || sub.renewsOn > today) continue;

      const charge = this.gateway.charge(sub.customerId, sub.pricePence, `${sub.plan} renewal`);
      if (charge.status === 'succeeded') {
        sub.status = 'active';
        sub.failedAttempts = 0;
        sub.renewsOn = nextMonth(sub.renewsOn);
        log.push(`${sub.customerId}: renewed until ${sub.renewsOn}`);
      } else {
        sub.failedAttempts++;
        sub.status = sub.failedAttempts >= MAX_ATTEMPTS ? 'cancelled' : 'past_due';
        log.push(`${sub.customerId}: payment failed (${sub.failedAttempts}), now ${sub.status}`);
      }
    }
    return log;
  }
}

function nextMonth(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + 1);
  return d.toISOString().slice(0, 10);
}
