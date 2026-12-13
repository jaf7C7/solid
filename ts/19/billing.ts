import type { Connection } from './connection.ts';

// overdueInvoices returns the ids of unpaid invoices due before today.
export function overdueInvoices(db: Connection, today: string): string[] {
  return db
    .query('invoices')
    .filter((row) => row.paid === 0 && String(row.dueOn) < today)
    .map((row) => String(row.id));
}
