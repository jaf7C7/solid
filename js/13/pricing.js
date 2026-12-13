const THREE_FOR_TWO = new Set(['TEA-EARLGREY', 'TEA-ASSAM']);
const BLACK_FRIDAY = '2026-11-27';
const FREE_DELIVERY_FROM = 5000;
const DELIVERY = 399;

// price works out what a customer pays for a basket on a given day.
// All amounts are in pence.
export function price(basket, today) {
  const subtotal = basket.lines.reduce((sum, l) => sum + l.qty * l.unitPence, 0);
  let discount = 0;
  const applied = [];

  for (const line of basket.lines) {
    if (THREE_FOR_TWO.has(line.sku) && line.qty >= 3) {
      const free = Math.floor(line.qty / 3);
      discount += free * line.unitPence;
      applied.push(`3 for 2 on ${line.sku}`);
    }
  }

  if (today === BLACK_FRIDAY) {
    const off = Math.round((subtotal - discount) * 0.2);
    discount += off;
    applied.push('Black Friday 20% off');
  }

  if (basket.customer.firstOrder && subtotal - discount >= 2000) {
    discount += 500;
    applied.push('£5 off first order');
  }

  const delivery = subtotal - discount >= FREE_DELIVERY_FROM ? 0 : DELIVERY;
  return { subtotal, discount, delivery, total: subtotal - discount + delivery, applied };
}
