import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const COMMON = new Set(['password123', 'qwertyuiop12', 'letmein12345', 'iloveyou1234']);

export class Password {
  constructor(plain) {
    this.plain = plain;
  }

  // problems lists everything wrong with the password, as messages to show
  // under the password field.
  problems() {
    const out = [];
    if (this.plain.length < 12) {
      out.push('Use at least 12 characters.');
    }
    if (!/\d/.test(this.plain)) {
      out.push('Add a number.');
    }
    if (!/[^A-Za-z0-9]/.test(this.plain)) {
      out.push('Add a symbol, like ! or #.');
    }
    if (COMMON.has(this.plain.toLowerCase())) {
      out.push('This password is too common.');
    }
    return out;
  }

  isAcceptable() {
    return this.problems().length === 0;
  }

  // meter returns the strength meter shown as the user types.
  meter() {
    const score = Math.max(0, 4 - this.problems().length);
    const labels = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'];
    const colours = ['#b00020', '#e65100', '#f9a825', '#7cb342', '#2e7d32'];
    return {
      bar: '■'.repeat(score) + '□'.repeat(4 - score),
      label: labels[score],
      colour: colours[score],
    };
  }

  hash() {
    if (!this.isAcceptable()) {
      throw new Error('refusing to hash an unacceptable password');
    }
    const salt = randomBytes(16);
    const key = scryptSync(this.plain, salt, 32, { N: 16384, r: 8, p: 1 });
    return `scrypt$16384$${salt.toString('base64')}$${key.toString('base64')}`;
  }

  matches(stored) {
    const [scheme, n, salt, key] = stored.split('$');
    if (scheme !== 'scrypt') {
      return false;
    }
    const expected = Buffer.from(key, 'base64');
    const actual = scryptSync(this.plain, Buffer.from(salt, 'base64'), expected.length, { N: Number(n), r: 8, p: 1 });
    return timingSafeEqual(actual, expected);
  }
}
