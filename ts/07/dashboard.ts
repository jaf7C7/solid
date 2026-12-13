import type { Inventory } from './inventory.ts';

// latestMovements returns the n most recent movements, newest first.
export function latestMovements(inventory: Inventory, n: number): string[] {
  return inventory.movements().splice(-n).reverse();
}

export function movementCount(inventory: Inventory): number {
  return inventory.movements().length;
}
