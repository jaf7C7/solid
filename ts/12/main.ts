import { type Product, search, type SearchOptions } from './search.ts';

const products: Product[] = [
  { name: 'Trail running shoe', brand: 'Swift', pricePence: 8999, stock: 4, rating: 4.6, tags: ['running', 'waterproof'] },
  { name: 'Road running shoe', brand: 'Swift', pricePence: 6999, stock: 0, rating: 4.1, tags: ['running'] },
  { name: 'Running socks (3 pack)', brand: 'Stride', pricePence: 1299, stock: 40, rating: 4.8, tags: ['running', 'socks'] },
  { name: 'Hiking boot', brand: 'Summit', pricePence: 12999, stock: 2, rating: 4.3, tags: ['hiking', 'waterproof'] },
  { name: 'Waterproof jacket', brand: 'Summit', pricePence: 9999, stock: 7, rating: 3.9, tags: ['waterproof'] },
];

const queries: Array<[string, SearchOptions]> = [
  ['everything', {}],
  ['"running", in stock', { text: 'running', inStockOnly: true }],
  ['under £100, rated 4+', { maxPricePence: 9999, minRating: 4 }],
  ['Summit, waterproof', { brands: ['Summit'], tag: 'waterproof' }],
];

for (const [label, options] of queries) {
  console.log(`${label}: ${search(products, options).map((p) => p.name).join('; ') || '(none)'}`);
}
