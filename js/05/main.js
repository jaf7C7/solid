import { RevenueReport } from './report.js';
import { InMemoryOrderRepository } from './repository.js';

const orders = [
  { id: 'o1', customerId: 'c1', placedOn: '2026-03-01', totalPence: 2599 },
  { id: 'o2', customerId: 'c2', placedOn: '2026-03-01', totalPence: 1000 },
  { id: 'o3', customerId: 'c1', placedOn: '2026-03-02', totalPence: 4550 },
  { id: 'o4', customerId: 'c3', placedOn: '2026-03-09', totalPence: 999 },
];

const repo = new InMemoryOrderRepository();
for (const o of orders) repo.save(o);
console.log(new RevenueReport(repo).run('2026-03-01', '2026-03-07'));

// The analytics replica is a read-only snapshot. It can only query by date.
const replica = {
  findBetween: (from, to) => orders.filter((o) => o.placedOn >= from && o.placedOn <= to),
};
try {
  console.log(new RevenueReport(replica).run('2026-03-01', '2026-03-07'));
} catch (err) {
  console.log('error:', err.message);
}
