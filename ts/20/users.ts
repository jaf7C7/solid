import { createHash } from 'node:crypto';
import type { User } from './user.ts';

const table = new Map<string, User>();
let nextId = 1;

// signUp validates a submitted sign-up form and stores the new user.
export function signUp(form: User, today: string): User {
  if (!form.email.includes('@')) {
    throw new Error('email is invalid');
  }
  if (!form.password || form.password.length < 8) {
    throw new Error('password must be at least 8 characters');
  }
  if (form.password !== form.confirmPassword) {
    throw new Error('passwords do not match');
  }
  const user: User = {
    ...form,
    id: `u${nextId++}`,
    createdAt: today,
    passwordHash: createHash('sha256').update(form.password).digest('hex'),
  };
  delete user.password;
  delete user.confirmPassword;
  table.set(user.id, user);
  return user;
}

export function findUser(id: string): User | undefined {
  return table.get(id);
}

// userResponse is the body of GET /api/users/:id.
export function userResponse(user: User): string {
  return JSON.stringify(user);
}
