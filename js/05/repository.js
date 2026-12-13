export const ORDER_REPOSITORY = [
  'findById',
  'findByCustomer',
  'findBetween',
  'save',
  'remove',
  'archiveBefore',
  'count',
  'exportCsv',
];

// assertImplements throws unless obj has every method in methods.
export function assertImplements(obj, methods, name) {
  const missing = methods.filter((m) => typeof obj?.[m] !== 'function');
  if (missing.length > 0) {
    throw new TypeError(`${name} must implement: ${missing.join(', ')}`);
  }
}

export class InMemoryOrderRepository {
  #orders = new Map();

  findById(id) {
    return this.#orders.get(id) ?? null;
  }

  findByCustomer(customerId) {
    return [...this.#orders.values()].filter((o) => o.customerId === customerId);
  }

  findBetween(from, to) {
    return [...this.#orders.values()].filter((o) => o.placedOn >= from && o.placedOn <= to);
  }

  save(order) {
    this.#orders.set(order.id, { ...order });
  }

  remove(id) {
    return this.#orders.delete(id);
  }

  archiveBefore(date) {
    let n = 0;
    for (const o of this.#orders.values()) {
      if (o.placedOn < date && !o.archived) {
        o.archived = true;
        n++;
      }
    }
    return n;
  }

  count() {
    return this.#orders.size;
  }

  exportCsv() {
    const rows = [...this.#orders.values()].map((o) => [o.id, o.customerId, o.placedOn, o.totalPence].join(','));
    return ['id,customerId,placedOn,totalPence', ...rows].join('\n');
  }
}
