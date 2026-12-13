// canonicalEmail returns one canonical spelling of an email address, so that
// addresses that reach the same inbox compare equal. Mail providers ignore
// dots and anything after a "+" in the part before the @.
export function canonicalEmail(email: string): string {
  const [local, domain] = email.trim().toLowerCase().split('@');
  const base = local.split('+')[0].replaceAll('.', '');
  return `${base}@${domain}`;
}
