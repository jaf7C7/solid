import { price } from './pricing.js';

const pounds = (p) => `£${(p / 100).toFixed(2)}`;

const baskets = [
  {
    name: 'regular',
    customer: { firstOrder: false },
    lines: [{ sku: 'TEA-EARLGREY', qty: 3, unitPence: 450 }, { sku: 'MUG-WHITE', qty: 1, unitPence: 800 }],
  },
  {
    name: 'new customer',
    customer: { firstOrder: true },
    lines: [{ sku: 'TEAPOT-CAST', qty: 1, unitPence: 3500 }, { sku: 'TEA-ASSAM', qty: 6, unitPence: 400 }],
  },
];

for (const day of ['2026-03-05', '2026-11-27']) {
  for (const b of baskets) {
    const r = price(b, day);
    console.log(
      `${day} ${b.name.padEnd(12)} subtotal ${pounds(r.subtotal)}  discount ${pounds(r.discount)}  ` +
        `delivery ${pounds(r.delivery)}  total ${pounds(r.total)}  [${r.applied.join('; ')}]`,
    );
  }
}
