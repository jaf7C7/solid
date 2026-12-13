import { type ClickEvent, ClickTracker, type KeyEvent, ShortcutHandler } from './events.ts';
import { Session } from './session.ts';

const session = new Session([new ShortcutHandler(), new ClickTracker()]);

const click: ClickEvent = { type: 'click', x: 120.4, y: 88.9 };
const save: KeyEvent = { type: 'key', key: 'S', shift: true };
const typing: KeyEvent = { type: 'key', key: 'a', shift: false };

for (const event of [click, save, typing]) {
  session.dispatch(event);
}
for (const line of session.log) {
  console.log(line);
}
