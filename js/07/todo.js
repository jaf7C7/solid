import { existsSync, readFileSync, writeFileSync } from 'node:fs';

export class TodoList {
  #items = [];
  #nextId = 1;

  constructor(path) {
    this.path = path;
    if (existsSync(path)) {
      const data = JSON.parse(readFileSync(path, 'utf8'));
      this.#items = data.items;
      this.#nextId = data.nextId;
    }
  }

  add(title, due = null) {
    if (!title.trim()) {
      throw new Error('a todo needs a title');
    }
    const item = { id: this.#nextId++, title: title.trim(), due, done: false };
    this.#items.push(item);
    return item;
  }

  complete(id) {
    const item = this.#items.find((i) => i.id === id);
    if (!item) {
      throw new Error(`no todo with id ${id}`);
    }
    item.done = true;
  }

  overdue(today) {
    return this.#items.filter((i) => !i.done && i.due && i.due < today);
  }

  render(today) {
    if (this.#items.length === 0) {
      return 'Nothing to do!';
    }
    const overdue = new Set(this.overdue(today).map((i) => i.id));
    return this.#items
      .map((i) => {
        const box = i.done ? '[x]' : '[ ]';
        const due = i.due ? ` (due ${i.due})` : '';
        const flag = overdue.has(i.id) ? '  << OVERDUE' : '';
        return `${box} ${String(i.id).padStart(2)}. ${i.title}${due}${flag}`;
      })
      .join('\n');
  }

  save() {
    writeFileSync(this.path, JSON.stringify({ items: this.#items, nextId: this.#nextId }, null, 2));
  }

  // run executes one command typed by the user, such as
  // "add Buy milk --due 2026-03-01", "done 2" or "list", and returns the text
  // to show them.
  run(line, today) {
    const [command, ...rest] = line.trim().split(/\s+/);
    switch (command) {
      case 'add': {
        const text = rest.join(' ');
        const match = text.match(/^(.*?)(?:\s+--due\s+(\d{4}-\d{2}-\d{2}))?$/);
        const item = this.add(match[1], match[2] ?? null);
        this.save();
        return `Added #${item.id}`;
      }
      case 'done': {
        const id = Number(rest[0]);
        if (!Number.isInteger(id)) {
          return 'usage: done <id>';
        }
        this.complete(id);
        this.save();
        return `Completed #${id}`;
      }
      case 'list':
        return this.render(today);
      default:
        return `unknown command "${command}"`;
    }
  }
}
