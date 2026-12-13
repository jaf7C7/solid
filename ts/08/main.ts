import { Accounts } from './accounts.ts';
import { dedupeSubscribers } from './newsletter.ts';

console.log('newsletter list:');
for (const email of dedupeSubscribers([
  'jo.bloggs@gmail.com',
  'JoBloggs@gmail.com',
  'jo.bloggs+deals@gmail.com',
  'sam@example.org',
])) {
  console.log(`  ${email}`);
}

console.log('accounts:');
const accounts = new Accounts();
for (const [email, password] of [
  ['jo.smith@acme.co.uk', 'correct horse'],
  ['josmith@acme.co.uk', 'battery staple'],
]) {
  try {
    accounts.register(email, password);
    console.log(`  registered ${email}`);
  } catch (err) {
    console.log(`  error: ${(err as Error).message}`);
  }
}
console.log('  josmith@acme.co.uk logs in with "correct horse" ->', accounts.logIn('josmith@acme.co.uk', 'correct horse'));
console.log('  j.o.smith+x@acme.co.uk logs in with "correct horse" ->', accounts.logIn('j.o.smith+x@acme.co.uk', 'correct horse'));
