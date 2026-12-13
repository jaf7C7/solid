import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

class JsonDatabase {
  constructor(file) {
    this.file = file;
    this.data = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  }

  all(collection) {
    return this.data[collection] ?? [];
  }

  find(collection, id) {
    return this.all(collection).find((doc) => doc.id === id) ?? null;
  }

  insert(collection, doc) {
    (this.data[collection] ??= []).push(doc);
    this.#flush();
  }

  update(collection, id, changes) {
    const doc = this.find(collection, id);
    Object.assign(doc, changes);
    this.#flush();
  }

  reset() {
    this.data = {};
    rmSync(this.file, { force: true });
  }

  #flush() {
    writeFileSync(this.file, JSON.stringify(this.data, null, 2));
  }
}

const dir = join(tmpdir(), 'accounts-app');
mkdirSync(dir, { recursive: true });

export default new JsonDatabase(join(dir, 'db.json'));
