import db from './db.js';

const PLANS = { free: { seats: 1 }, pro: { seats: 5 }, team: { seats: 25 } };

export function openAccount(email, plan = 'free') {
  if (!/^[^@\s]+@[^@\s]+$/.test(email)) {
    throw new Error(`invalid email "${email}"`);
  }
  if (!PLANS[plan]) {
    throw new Error(`unknown plan "${plan}"`);
  }
  if (db.all('accounts').some((a) => a.email === email)) {
    throw new Error(`${email} already has an account`);
  }
  const account = { id: `acc_${db.all('accounts').length + 1}`, email, plan, seats: PLANS[plan].seats };
  db.insert('accounts', account);
  return account;
}

export function changePlan(id, plan) {
  const account = db.find('accounts', id);
  if (!account) {
    throw new Error(`no account ${id}`);
  }
  if (!PLANS[plan]) {
    throw new Error(`unknown plan "${plan}"`);
  }
  if (account.plan === plan) {
    return account;
  }
  db.update('accounts', id, { plan, seats: PLANS[plan].seats });
  return db.find('accounts', id);
}
