import { List, SortedList } from './list.ts';
import { RecentSearches } from './recent.ts';

const queries = ['tents', 'sleeping bag', 'Camping stove', 'head torch', 'water filter'];

const plain = new RecentSearches(new List<string>());
const sorted = new RecentSearches(new SortedList<string>((a, b) => a.localeCompare(b, 'en')));

for (const q of queries) {
  plain.record(q);
  sorted.record(q);
}

console.log('searched, in order:', queries.join(', '));
console.log('List       -> 3 most recent:', plain.mostRecent(3).join(', '));
console.log('SortedList -> 3 most recent:', sorted.mostRecent(3).join(', '));
