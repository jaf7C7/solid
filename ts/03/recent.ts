import type { List } from './list.ts';

// RecentSearches remembers what a user searched for, most recent first.
export class RecentSearches {
  private searches: List<string>;

  constructor(searches: List<string>) {
    this.searches = searches;
  }

  record(query: string): void {
    this.searches.push(query.trim().toLowerCase());
  }

  mostRecent(n: number): string[] {
    return this.searches.last(n).reverse();
  }
}
