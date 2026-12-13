export class Money {
  constructor(pence, currency = 'GBP') {
    if (!Number.isInteger(pence)) {
      throw new TypeError('pence must be an integer');
    }
    this.pence = pence;
    this.currency = currency;
  }

  add(other) {
    if (other.currency !== this.currency) {
      throw new Error(`cannot add ${other.currency} to ${this.currency}`);
    }
    return new Money(this.pence + other.pence, this.currency);
  }

  format() {
    const symbol = { GBP: '£', EUR: '€', USD: '$' }[this.currency] ?? `${this.currency} `;
    return `${symbol}${(this.pence / 100).toFixed(2)}`;
  }
}
