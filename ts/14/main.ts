import { type Entity, RecordCache, uniqueById } from './entity.ts';

interface Document extends Entity {
  title: string;
}

const docs = new RecordCache<Document>(2);
for (const id of ['d1', 'd2', 'd1', 'd3']) {
  docs.put({ id, title: `Doc ${id}`, createdAt: '2026-01-01', updatedAt: '2026-03-01', version: 3, ownerId: 'u1' });
}
console.log('documents cached:', docs.ids().join(', '));

// Search results come from the search index, which only stores ids and
// titles. To reuse the cache and de-duplication, they're padded out with
// placeholder values.
interface SearchHit extends Entity {
  title: string;
  score: number;
}
const hit = (id: string, title: string, score: number): SearchHit => ({
  id,
  title,
  score,
  createdAt: '',
  updatedAt: '',
  version: 0,
  ownerId: '',
});

const hits = uniqueById([hit('d7', 'Holiday rota', 0.9), hit('d2', 'Budget 2026', 0.8), hit('d7', 'Holiday rota', 0.7)]);
console.log('search hits:', hits.map((h) => `${h.title} (${h.score})`).join(', '));

const recentHits = new RecordCache<SearchHit>(10);
for (const h of hits) recentHits.put(h);
console.log('hits cached:', recentHits.ids().join(', '));
