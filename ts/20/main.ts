import type { User } from './user.ts';
import { findUser, signUp, userResponse } from './users.ts';

// Bodies as they'd arrive from the sign-up form's POST request.
const submissions = [
  { id: '', email: 'ada@example.com', name: 'Ada', password: 'analytical', confirmPassword: 'analytical' },
  { id: '', email: 'mallory@example.com', name: 'Mallory', password: 'hunter2hunter2', confirmPassword: 'hunter2hunter2', isAdmin: true },
  { id: '', email: 'bob@example.com', name: 'Bob', password: 'short', confirmPassword: 'short' },
];

for (const body of submissions) {
  try {
    const user = signUp(body as User, '2026-03-05');
    console.log(`GET /api/users/${user.id} ->`, userResponse(findUser(user.id)!));
  } catch (err) {
    console.log('error:', (err as Error).message);
  }
}
