export interface Charge {
  id: string;
  customerId: string;
  amountPence: number;
  status: 'succeeded' | 'failed';
}

// PaymentGateway is the app's wrapper around the payment provider.
export interface PaymentGateway {
  createCustomer(email: string): string;
  attachCard(customerId: string, cardToken: string): void;
  charge(customerId: string, amountPence: number, description: string): Charge;
  authorise(customerId: string, amountPence: number): string;
  capture(authorisationId: string): Charge;
  voidAuthorisation(authorisationId: string): void;
  refund(chargeId: string, amountPence?: number): void;
  listDisputes(since: string): string[];
}

// InMemoryGateway behaves like the provider's test mode. Cards ending in 0002
// are always declined.
export class InMemoryGateway implements PaymentGateway {
  private cards = new Map<string, string>();
  private charges: Charge[] = [];
  private nextId = 1;

  createCustomer(email: string): string {
    return `cus_${email.split('@')[0]}`;
  }
  attachCard(customerId: string, cardToken: string): void {
    this.cards.set(customerId, cardToken);
  }
  charge(customerId: string, amountPence: number, _description: string): Charge {
    const declined = this.cards.get(customerId)?.endsWith('0002') ?? true;
    const charge: Charge = { id: `ch_${this.nextId++}`, customerId, amountPence, status: declined ? 'failed' : 'succeeded' };
    this.charges.push(charge);
    return charge;
  }
  authorise(customerId: string, _amountPence: number): string {
    return `auth_${customerId}`;
  }
  capture(authorisationId: string): Charge {
    return this.charge(authorisationId.replace('auth_', ''), 0, 'capture');
  }
  voidAuthorisation(_authorisationId: string): void {}
  refund(_chargeId: string, _amountPence?: number): void {}
  listDisputes(_since: string): string[] {
    return [];
  }
}
