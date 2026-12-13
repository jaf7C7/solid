import { type Customer, quote } from './quote.ts';

const customers: Customer[] = [
  { name: 'Ada', loyaltyYears: 3, country: 'GB' },
  { name: 'Aoife', loyaltyYears: 1, country: 'IE' },
];

const money = (p: number): string => `£${(p / 100).toFixed(2)}`;

// The only way to try the code with different flags is to change the
// process's environment.
for (const [loyalty, oss] of [
  ['off', 'off'],
  ['on', 'off'],
  ['on', 'on'],
]) {
  process.env.FEATURE_LOYALTY_DISCOUNT = loyalty;
  process.env.OSS_VAT = oss;
  console.log(`loyalty discount ${loyalty}, OSS VAT ${oss}:`);
  for (const c of customers) {
    const q = quote(10000, c);
    console.log(`  ${c.name.padEnd(6)} discount ${money(q.discountPence)}  VAT ${money(q.vatPence)}  total ${money(q.totalPence)}`);
  }
}
