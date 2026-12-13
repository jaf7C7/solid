import { renderFeed } from './feed.js';

const notifications = [
  { type: 'follow', actor: 'grace', at: '2026-03-05T08:00:00Z' },
  { type: 'like', actors: ['alan', 'ada', 'linus'], post: 'Why I love Go', at: '2026-03-05T09:30:00Z' },
  { type: 'comment', actor: 'ken', post: 'Why I love Go', text: 'Have you tried writing it in C instead? Much faster.', at: '2026-03-05T10:15:00Z' },
  { type: 'mention', actor: 'rob', post: 'Simplicity is complicated', at: '2026-03-05T11:00:00Z' },
];

for (const line of renderFeed(notifications)) {
  console.log(line);
}

console.log('--- after reposts launch');
try {
  const withRepost = [...notifications, { type: 'repost', actor: 'barbara', post: 'Why I love Go', at: '2026-03-05T12:00:00Z' }];
  for (const line of renderFeed(withRepost)) {
    console.log(line);
  }
} catch (err) {
  console.log('error:', err.message);
}
