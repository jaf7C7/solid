import { User } from './user.js';

const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// renderAvatar returns the HTML for a user's avatar: their picture if they
// have one, otherwise their initials.
export function renderAvatar(user, size = 32) {
  if (!(user instanceof User)) {
    throw new TypeError('renderAvatar expects a User');
  }
  if (user.avatarUrl) {
    return `<img class="avatar" src="${escape(user.avatarUrl)}" alt="${escape(user.fullName)}" width="${size}" height="${size}">`;
  }
  return `<span class="avatar" title="${escape(user.fullName)}" style="width:${size}px">${escape(user.initials)}</span>`;
}
