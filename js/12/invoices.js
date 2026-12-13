import { JsonlTable } from './jsonlTable.js';

const PAYMENT_TERMS_DAYS = 30;

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export class Invoices extends JsonlTable {
  raise(customer, amountPence, issuedOn) {
    if (amountPence <= 0) {
      throw new Error('invoice amount must be positive');
    }
    const count = this.where((r) => r.kind === 'invoice').length;
    const number = `INV-${String(count + 1).padStart(4, '0')}`;
    this.append({ kind: 'invoice', number, customer, amountPence, issuedOn, dueOn: addDays(issuedOn, PAYMENT_TERMS_DAYS) });
    return number;
  }

  recordPayment(number, paidOn) {
    if (this.where((r) => r.kind === 'invoice' && r.number === number).length === 0) {
      throw new Error(`no invoice ${number}`);
    }
    this.append({ kind: 'payment', number, paidOn });
  }

  // overdue returns unpaid invoices whose due date is before today.
  overdue(today) {
    const paid = new Set(this.where((r) => r.kind === 'payment').map((r) => r.number));
    return this.where((r) => r.kind === 'invoice' && !paid.has(r.number) && r.dueOn < today);
  }
}
