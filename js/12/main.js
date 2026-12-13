import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Invoices } from './invoices.js';

const dir = mkdtempSync(join(tmpdir(), 'invoices-'));

try {
  const invoices = new Invoices(join(dir, 'invoices.jsonl'));
  const a = invoices.raise('Acme Ltd', 120000, '2026-01-10');
  const b = invoices.raise('Globex', 45000, '2026-01-25');
  const c = invoices.raise('Initech', 9900, '2026-02-20');
  console.log('raised', a, b, c);

  invoices.recordPayment(a, '2026-02-01');
  for (const action of [() => invoices.raise('Umbrella', 0, '2026-03-01'), () => invoices.recordPayment('INV-0099', '2026-03-01')]) {
    try {
      action();
    } catch (err) {
      console.log('error:', err.message);
    }
  }

  for (const today of ['2026-02-20', '2026-03-05', '2026-04-01']) {
    const overdue = invoices.overdue(today).map((i) => `${i.number} ${i.customer} (due ${i.dueOn})`);
    console.log(`overdue on ${today}: ${overdue.join(', ') || 'none'}`);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
