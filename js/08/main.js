import { Money } from './money.js';
import { deserialize, serialize } from './serialize.js';

const session = {
  user: 'ada',
  lastSeen: new Date('2026-03-05T09:00:00Z'),
  tags: new Set(['beta', 'admin']),
  prefs: new Map([['theme', 'dark']]),
  visits: 12345678901234567890n,
};

const restored = deserialize(JSON.parse(JSON.stringify(serialize(session))));
console.log('lastSeen is a Date:', restored.lastSeen instanceof Date, restored.lastSeen.toISOString());
console.log('tags:', [...restored.tags].join(', '));
console.log('theme:', restored.prefs.get('theme'));
console.log('visits:', restored.visits.toString());

const basket = { items: ['tea', 'scones'], total: new Money(1250) };
const restoredBasket = deserialize(JSON.parse(JSON.stringify(serialize(basket))));
console.log('total is Money:', restoredBasket.total instanceof Money);
try {
  console.log('total:', restoredBasket.total.add(new Money(300)).format());
} catch (err) {
  console.log('error:', err.message);
}
