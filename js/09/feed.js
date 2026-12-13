function truncate(text, max) {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function others(actors) {
  if (actors.length === 1) return actors[0];
  if (actors.length === 2) return `${actors[0]} and ${actors[1]}`;
  return `${actors[0]} and ${actors.length - 1} others`;
}

// renderFeed turns raw notifications into the lines shown in the activity
// feed, newest first.
export function renderFeed(notifications) {
  const sorted = [...notifications].sort((a, b) => b.at.localeCompare(a.at));
  const lines = [];

  for (const n of sorted) {
    if (n.type === 'comment') {
      lines.push(`💬 ${n.actor} commented on "${n.post}": ${truncate(n.text, 30)}`);
    } else if (n.type === 'like') {
      lines.push(`❤️ ${others(n.actors)} liked "${n.post}"`);
    } else if (n.type === 'follow') {
      lines.push(`➕ ${n.actor} started following you`);
    } else if (n.type === 'mention') {
      lines.push(`📣 ${n.actor} mentioned you in "${n.post}"`);
    } else {
      throw new Error(`unknown notification type "${n.type}"`);
    }
  }
  return lines;
}
