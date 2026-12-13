export class Inventory {
  protected levels = new Map<string, number>();
  protected log: string[] = [];

  receive(sku: string, quantity: number): void {
    this.levels.set(sku, this.level(sku) + quantity);
    this.log.push(`+${quantity} ${sku}`);
  }

  ship(sku: string, quantity: number): void {
    if (this.level(sku) < quantity) {
      throw new Error(`only ${this.level(sku)} ${sku} in stock`);
    }
    this.levels.set(sku, this.level(sku) - quantity);
    this.log.push(`-${quantity} ${sku}`);
  }

  level(sku: string): number {
    return this.levels.get(sku) ?? 0;
  }

  // movements returns every stock movement so far, oldest first. The array
  // belongs to the caller, who may change it freely.
  movements(): string[] {
    return [...this.log];
  }
}

// HighVolumeInventory is for warehouses with millions of movements, where
// copying the log on every call is too slow.
export class HighVolumeInventory extends Inventory {
  override movements(): string[] {
    return this.log;
  }
}
