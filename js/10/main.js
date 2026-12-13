import { changePlan, openAccount } from './accounts.js';
import db from './db.js';

// Start from an empty database so every run behaves the same.
db.reset();

const steps = [
  () => openAccount('ada@example.com'),
  () => openAccount('alan@example.com', 'pro'),
  () => openAccount('ada@example.com', 'team'),
  () => openAccount('grace', 'free'),
  () => changePlan('acc_1', 'team'),
  () => changePlan('acc_2', 'enterprise'),
  () => changePlan('acc_9', 'pro'),
];

for (const step of steps) {
  try {
    console.log(JSON.stringify(step()));
  } catch (err) {
    console.log('error:', err.message);
  }
}

db.reset();
