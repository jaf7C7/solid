export interface UiEvent {
  type: string;
}

export interface ClickEvent extends UiEvent {
  type: 'click';
  x: number;
  y: number;
}

export interface KeyEvent extends UiEvent {
  type: 'key';
  key: string;
  shift: boolean;
}

// A Handler reacts to UI events and returns a line for the session log.
// Handlers receive every event; the base implementation ignores them all.
export class Handler {
  handle(event: UiEvent): string {
    return `ignored ${event.type}`;
  }
}

export class ClickTracker extends Handler {
  override handle(event: ClickEvent): string {
    return `click at (${event.x.toFixed(0)}, ${event.y.toFixed(0)})`;
  }
}

export class ShortcutHandler extends Handler {
  override handle(event: UiEvent): string {
    if (event.type !== 'key') {
      return super.handle(event);
    }
    const key = event as KeyEvent;
    return key.shift && key.key === 'S' ? 'shortcut: save all' : `key ${key.key}`;
  }
}
