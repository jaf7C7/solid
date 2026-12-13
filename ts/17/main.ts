import { type Carrier, describe, shippingCostPence, trackingUrl } from './carriers.ts';

const options: Carrier[] = [
  { kind: 'royal-mail', service: 'second' },
  { kind: 'royal-mail', service: 'first' },
  { kind: 'dpd', nextDay: false },
  { kind: 'dpd', nextDay: true },
  { kind: 'click-and-collect', storeId: 'LDN-04' },
];

for (const weight of [400, 3500]) {
  console.log(`parcel weighing ${weight}g:`);
  for (const c of options) {
    const cost = (shippingCostPence(c, weight) / 100).toFixed(2);
    console.log(`  ${describe(c).padEnd(26)} £${cost.padStart(5)}  ${trackingUrl(c, 'AB123') ?? '(no tracking)'}`);
  }
}
