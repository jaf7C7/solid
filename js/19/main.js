import { createHmac } from 'node:crypto';
import { BillingWebhook } from './webhook.js';

const secret = 'whsec_test';
const hook = new BillingWebhook(secret, new Map());

function send(event, { signWith = secret, raw } = {}) {
  const body = raw ?? JSON.stringify(event);
  const signature = createHmac('sha256', signWith).update(body).digest('hex');
  const res = hook.handle(body, { 'x-signature': signature });
  console.log(`${res.status} ${res.body}`);
}

const event = (type) => ({ type, data: { object: { customer: 'cus_42' } } });

send(event('invoice.paid'));
send(event('invoice.payment_failed'));
send(event('invoice.payment_failed'));
send(event('invoice.paid'));
send(event('invoice.payment_failed'), { signWith: 'wrong-secret' });
send(event('invoice.payment_failed'));
send(event('invoice.payment_failed'));
send(event('invoice.payment_failed'));
send(event('invoice.paid'));
send(event('charge.refunded'));
send(null, { raw: '{not json' });
