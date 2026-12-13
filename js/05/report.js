import { assertImplements, ORDER_REPOSITORY } from './repository.js';

export class RevenueReport {
  constructor(orders) {
    assertImplements(orders, ORDER_REPOSITORY, 'orders');
    this.orders = orders;
  }

  // run returns revenue per day between from and to, inclusive.
  run(from, to) {
    const byDay = new Map();
    for (const o of this.orders.findBetween(from, to)) {
      byDay.set(o.placedOn, (byDay.get(o.placedOn) ?? 0) + o.totalPence);
    }
    const days = [...byDay.keys()].sort();
    const lines = days.map((d) => `${d}  £${(byDay.get(d) / 100).toFixed(2)}`);
    const total = [...byDay.values()].reduce((a, b) => a + b, 0);
    lines.push(`total       £${(total / 100).toFixed(2)}`);
    return lines.join('\n');
  }
}
