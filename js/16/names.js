// displayName returns the name to show for a user.
export function displayName(user) {
  const name = user.preferredName || `${user.firstName} ${user.lastName}`;
  return name.length > 20 ? `${name.slice(0, 19)}…` : name;
}
