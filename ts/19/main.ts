import { overdueInvoices } from './billing.ts';
import { Connection, PooledConnection } from './connection.ts';

for (const db of [new Connection(), new PooledConnection()]) {
  try {
    console.log(`${db.constructor.name}: overdue = ${overdueInvoices(db, '2026-03-05').join(', ')}`);
  } catch (err) {
    console.log(`${db.constructor.name}: error: ${(err as Error).message}`);
  }
  console.log(`  events: ${db.events.join(', ') || '(none)'}`);
}
