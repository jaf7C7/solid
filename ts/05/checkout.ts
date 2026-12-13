import { container } from './container.ts';
import type { Mailer, Payments, Stock } from './services.ts';

export interface Order {
  customer: string;
  email: string;
  sku: string;
  qty: number;
  unitPence: number;
}

export class Checkout {
  placeOrder(order: Order): string {
    const stock = container.resolve<Stock>('stock');
    if (!stock.reserve(order.sku, order.qty)) {
      return `sorry, not enough ${order.sku}`;
    }

    const payments = container.resolve<Payments>('payments');
    const chargeId = payments.charge(order.customer, order.qty * order.unitPence);

    const mailer = container.resolve<Mailer>('mailer');
    mailer.send(order.email, `Order confirmed (${chargeId})`);
    return `order placed (${chargeId})`;
  }
}
