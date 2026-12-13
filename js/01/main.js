import { renderAvatar } from './avatar.js';
import { User } from './user.js';

const db = {
  update: async () => {},
  insert: async () => {},
};

const ada = new User(db, { id: 'u1', firstName: 'Ada', lastName: 'Lovelace', email: 'ada@example.com', avatarUrl: '/img/ada.png' });
const alan = new User(db, { id: 'u2', firstName: 'Alan', lastName: 'Turing', email: 'alan@example.com' });
console.log(renderAvatar(ada));
console.log(renderAvatar(alan, 48));

// Invitation emails show an avatar for someone who hasn't signed up yet.
const invitee = { firstName: 'Grace', lastName: 'Hopper' };
try {
  console.log(renderAvatar(invitee));
} catch (err) {
  console.log('error:', err.message);
}
try {
  console.log(renderAvatar(new User(null, invitee)));
} catch (err) {
  console.log('error:', err.message);
}
