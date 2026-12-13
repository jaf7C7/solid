import { SalesReport, StockReport } from './reports.ts';

const sales = new SalesReport([
  { product: 'Notebook', quantity: 12, pricePence: 499 },
  { product: 'Fountain pen', quantity: 3, pricePence: 2499 },
  { product: 'Ink (blue)', quantity: 7, pricePence: 650 },
]);

const stock = new StockReport([
  { product: 'Notebook', onHand: 40, reorderAt: 10 },
  { product: 'Fountain pen', onHand: 2, reorderAt: 5 },
  { product: 'Ink (blue)', onHand: 5, reorderAt: 5 },
]);

console.log(sales.render());
console.log();
console.log(stock.render());
