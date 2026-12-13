// ReadOnlySettings is a Map of settings that can't be changed once created.
export class ReadOnlySettings extends Map {
  constructor(entries) {
    super(entries);
    this.locked = true;
  }

  set(key, value) {
    if (this.locked) {
      throw new Error(`settings are read-only (tried to set "${key}")`);
    }
    return super.set(key, value);
  }

  delete(key) {
    throw new Error(`settings are read-only (tried to delete "${key}")`);
  }

  clear() {
    throw new Error('settings are read-only');
  }
}
