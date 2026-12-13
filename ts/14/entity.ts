// Entity is the shape every stored record has.
export interface Entity {
  id: string;
  createdAt: string;
  updatedAt: string;
  version: number;
  ownerId: string;
}

// RecordCache keeps the most recently used records in memory, keyed by id.
export class RecordCache<T extends Entity> {
  private items = new Map<string, T>();
  private capacity: number;

  constructor(capacity: number) {
    this.capacity = capacity;
  }

  put(item: T): void {
    this.items.delete(item.id);
    this.items.set(item.id, item);
    if (this.items.size > this.capacity) {
      this.items.delete(this.items.keys().next().value!);
    }
  }

  get(id: string): T | undefined {
    const item = this.items.get(id);
    if (item) this.put(item);
    return item;
  }

  ids(): string[] {
    return [...this.items.keys()];
  }
}

// uniqueById removes repeated records, keeping the first of each.
export function uniqueById<T extends Entity>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((i) => !seen.has(i.id) && seen.add(i.id));
}
