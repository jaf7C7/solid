// List is a growable list. push adds an item to the end.
export class List<T> {
  protected items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  get length(): number {
    return this.items.length;
  }

  // last returns the n items at the end of the list.
  last(n: number): T[] {
    return this.items.slice(Math.max(0, this.items.length - n));
  }

  toArray(): T[] {
    return [...this.items];
  }
}

// SortedList keeps its items in order, so they can be displayed or searched
// without sorting first.
export class SortedList<T> extends List<T> {
  private compare: (a: T, b: T) => number;

  constructor(compare: (a: T, b: T) => number) {
    super();
    this.compare = compare;
  }

  override push(item: T): void {
    const i = this.items.findIndex((existing) => this.compare(item, existing) < 0);
    this.items.splice(i === -1 ? this.items.length : i, 0, item);
  }
}
