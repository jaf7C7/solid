import { canonicalEmail } from './canonical.ts';

// dedupeSubscribers removes repeat sign-ups so nobody gets the newsletter
// twice, keeping the first address each person used.
export function dedupeSubscribers(emails: string[]): string[] {
  const seen = new Set<string>();
  return emails.filter((email) => {
    const key = canonicalEmail(email);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
