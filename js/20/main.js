import { Password } from './password.js';

for (const attempt of ['hunter2', 'password123', 'correcthorsebattery', 'c0rrect-h0rse-battery']) {
  const pw = new Password(attempt);
  const m = pw.meter();
  console.log(`${attempt.padEnd(22)} ${m.bar} ${m.label} (${m.colour})`);
  for (const p of pw.problems()) {
    console.log(`    - ${p}`);
  }
}

const stored = new Password('c0rrect-h0rse-battery').hash();
console.log('hash scheme:', stored.split('$').slice(0, 2).join('$'));
console.log('right password matches:', new Password('c0rrect-h0rse-battery').matches(stored));
console.log('wrong password matches:', new Password('c0rrect-h0rse-batterY').matches(stored));

try {
  new Password('hunter2').hash();
} catch (err) {
  console.log('error:', err.message);
}
