import type { Handler, UiEvent } from './events.ts';

// Session sends every event to every handler and keeps a log of the results.
export class Session {
  private handlers: Handler[];
  readonly log: string[] = [];

  constructor(handlers: Handler[]) {
    this.handlers = handlers;
  }

  dispatch(event: UiEvent): void {
    for (const h of this.handlers) {
      try {
        this.log.push(`${h.constructor.name}: ${h.handle(event)}`);
      } catch (err) {
        this.log.push(`${h.constructor.name}: crashed: ${(err as Error).message}`);
      }
    }
  }
}
