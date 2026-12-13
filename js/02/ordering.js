// An Ordering decides the order of two items. compare(a, b) returns a negative
// number if a comes first, a positive number if b comes first, and 0 if their
// order doesn't matter.
export class Ordering {
  compare(a, b) {
    return 0;
  }

  sort(items) {
    return [...items].sort((a, b) => this.compare(a, b));
  }

  // insert returns a copy of sorted with item added in the right place.
  insert(sorted, item) {
    let lo = 0;
    let hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.compare(sorted[mid], item) <= 0) lo = mid + 1;
      else hi = mid;
    }
    return [...sorted.slice(0, lo), item, ...sorted.slice(lo)];
  }
}

export class ByPrice extends Ordering {
  compare(a, b) {
    return a.pricePence - b.pricePence;
  }
}

export class ByName extends Ordering {
  compare(a, b) {
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  }
}

export class ByNewest extends Ordering {
  compare(a, b) {
    return a.listedOn < b.listedOn;
  }
}
