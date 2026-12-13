import { ByName, ByNewest, ByPrice } from './ordering.js';

const listings = [
  { name: 'Bike', pricePence: 12000, listedOn: '2026-02-11' },
  { name: 'Armchair', pricePence: 4500, listedOn: '2026-03-01' },
  { name: 'Desk', pricePence: 8000, listedOn: '2026-01-20' },
  { name: 'Camera', pricePence: 25000, listedOn: '2026-02-27' },
  { name: 'Easel', pricePence: 3000, listedOn: '2026-03-04' },
  { name: 'Fridge', pricePence: 15000, listedOn: '2026-01-05' },
];
const newListing = { name: 'Guitar', pricePence: 9500, listedOn: '2026-02-15' };

const show = (items, field) => items.map((l) => `${l.name}(${l[field]})`).join(' ');

for (const [label, ordering, field] of [
  ['by price', new ByPrice(), 'pricePence'],
  ['by name', new ByName(), 'name'],
  ['by newest', new ByNewest(), 'listedOn'],
]) {
  const sorted = ordering.sort(listings);
  console.log(`${label}: ${show(sorted, field)}`);
  console.log(`  + new: ${show(ordering.insert(sorted, newListing), field)}`);
}
