export interface Payments {
  charge(customer: string, pence: number): string;
}

export interface Stock {
  reserve(sku: string, qty: number): boolean;
}

export interface Mailer {
  send(to: string, subject: string): void;
}

export class ConsolePayments implements Payments {
  charge(customer: string, pence: number): string {
    console.log(`  [payments] charged ${customer} £${(pence / 100).toFixed(2)}`);
    return `ch_${customer}`;
  }
}

export class MemoryStock implements Stock {
  private levels: Map<string, number>;

  constructor(levels: Record<string, number>) {
    this.levels = new Map(Object.entries(levels));
  }

  reserve(sku: string, qty: number): boolean {
    const have = this.levels.get(sku) ?? 0;
    if (have < qty) return false;
    this.levels.set(sku, have - qty);
    console.log(`  [stock] reserved ${qty} x ${sku}, ${have - qty} left`);
    return true;
  }
}

export class ConsoleMailer implements Mailer {
  send(to: string, subject: string): void {
    console.log(`  [mail] to ${to}: ${subject}`);
  }
}
