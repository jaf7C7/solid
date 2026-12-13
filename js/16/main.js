import { auditEntry } from './audit.js';
import { welcomeEmail } from './email.js';

const users = [
  { id: 'u1', firstName: 'Ada', lastName: 'Lovelace', email: 'ada@example.com' },
  { id: 'u2', firstName: 'Samantha', lastName: 'Jones', preferredName: 'Sam', email: 'sam@example.com' },
  { id: 'u3', firstName: 'Bartholomew', lastName: 'Montgomery-Smythe', email: 'bart@example.com' },
];

for (const user of users) {
  const email = welcomeEmail(user);
  console.log(`email to ${email.to}: ${email.subject}`);
  console.log(auditEntry(user, 'account.created', '2026-03-05T09:00:00Z'));
  console.log(auditEntry(user, 'consent.marketing.granted', '2026-03-05T09:00:01Z'));
}
