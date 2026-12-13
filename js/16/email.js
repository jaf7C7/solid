import { displayName } from './names.js';

// welcomeEmail builds the welcome email sent after sign-up.
export function welcomeEmail(user) {
  return {
    to: user.email,
    subject: `Welcome aboard, ${displayName(user)}!`,
    body: `Hi ${displayName(user)},\n\nThanks for joining. Your first month is on us.`,
  };
}
