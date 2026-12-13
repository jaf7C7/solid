import { appendFileSync, existsSync, readFileSync } from 'node:fs';

// JsonlTable is an append-only table stored as one JSON record per line.
export class JsonlTable {
  constructor(path) {
    this.path = path;
  }

  append(record) {
    appendFileSync(this.path, `${JSON.stringify(record)}\n`);
  }

  readAll() {
    if (!existsSync(this.path)) return [];
    return readFileSync(this.path, 'utf8')
      .split('\n')
      .filter(Boolean)
      .map((line) => JSON.parse(line));
  }

  where(predicate) {
    return this.readAll().filter(predicate);
  }
}
