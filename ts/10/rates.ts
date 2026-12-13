import { readFileSync } from 'node:fs';
import { join } from 'node:path';

interface RatesFile {
  base: string;
  asOf: string;
  rates: Record<string, number>;
}

// ExchangeRates holds today's rates from the finance team's published file.
export class ExchangeRates {
  private static data: RatesFile | null = null;

  static load(path = join(import.meta.dirname, 'rates.json')): void {
    ExchangeRates.data = JSON.parse(readFileSync(path, 'utf8')) as RatesFile;
  }

  static rate(currency: string): number {
    if (!ExchangeRates.data) {
      ExchangeRates.load();
    }
    const rate = ExchangeRates.data!.rates[currency];
    if (rate === undefined) {
      throw new Error(`no exchange rate for ${currency}`);
    }
    return rate;
  }

  static asOf(): string {
    if (!ExchangeRates.data) {
      ExchangeRates.load();
    }
    return ExchangeRates.data!.asOf;
  }
}
