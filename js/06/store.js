// createStore holds the application state. Every subscriber is called with the
// new state whenever anything in it changes.
export function createStore(initial) {
  let state = initial;
  const listeners = new Set();

  return {
    getState: () => state,

    update(fn) {
      state = fn(state);
      for (const listener of listeners) listener(state);
    },

    subscribe(listener) {
      listeners.add(listener);
      listener(state);
      return () => listeners.delete(listener);
    },
  };
}
