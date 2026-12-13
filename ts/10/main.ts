import { priceList } from './prices.ts';

const items = [
  { name: 'Starter kit', pricePence: 2500 },
  { name: 'Refill (x10)', pricePence: 899 },
  { name: 'Pro bundle', pricePence: 14900 },
];

for (const currency of ['GBP', 'EUR', 'JPY', 'CHF']) {
  try {
    for (const line of priceList(items, currency)) console.log(line);
  } catch (err) {
    console.log('error:', (err as Error).message);
  }
  console.log();
}
