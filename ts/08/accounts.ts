import { createHash } from 'node:crypto';
import { canonicalEmail } from './canonical.ts';

const hash = (password: string): string => createHash('sha256').update(password).digest('hex');

interface Account {
  email: string;
  passwordHash: string;
}

export class Accounts {
  private byEmail = new Map<string, Account>();

  register(email: string, password: string): void {
    const key = canonicalEmail(email);
    if (this.byEmail.has(key)) {
      throw new Error(`${email} is already registered`);
    }
    this.byEmail.set(key, { email, passwordHash: hash(password) });
  }

  // logIn returns the email of the account logged in to, or null.
  logIn(email: string, password: string): string | null {
    const account = this.byEmail.get(canonicalEmail(email));
    return account && account.passwordHash === hash(password) ? account.email : null;
  }
}
