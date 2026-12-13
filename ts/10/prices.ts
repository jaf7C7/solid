import { ExchangeRates } from './rates.ts';

const SYMBOLS: Record<string, string> = { GBP: '£', EUR: '€', USD: '$', JPY: '¥' };
const NO_MINOR_UNITS = new Set(['JPY']);

// localPrice converts a GBP price to another currency as a "charm" price:
// rounded up to a whole unit, minus one minor unit (so 24.20 becomes 24.99
// and 25.00 becomes 24.99), or rounded up to a multiple of ten for
// currencies without minor units.
export function localPrice(pricePence: number, currency: string): string {
  const amount = (pricePence / 100) * ExchangeRates.rate(currency);
  const symbol = SYMBOLS[currency] ?? `${currency} `;
  if (NO_MINOR_UNITS.has(currency)) {
    return `${symbol}${Math.ceil(amount / 10) * 10}`;
  }
  return `${symbol}${(Math.ceil(amount) - 0.01).toFixed(2)}`;
}

export function priceList(items: Array<{ name: string; pricePence: number }>, currency: string): string[] {
  return [
    `Prices in ${currency} (rates as of ${ExchangeRates.asOf()})`,
    ...items.map((i) => `${i.name.padEnd(14)} ${localPrice(i.pricePence, currency)}`),
  ];
}
