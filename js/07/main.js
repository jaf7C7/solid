import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { TodoList } from './todo.js';

const dir = mkdtempSync(join(tmpdir(), 'todo-'));
const path = join(dir, 'todos.json');
const today = '2026-03-05';

try {
  const todos = new TodoList(path);
  for (const line of [
    'add Buy milk --due 2026-03-01',
    'add Book dentist --due 2026-03-10',
    'add Read SOLID chapter',
    'done 1',
    'add File tax return --due 2026-01-31',
    'done x',
    'archive 2',
    'list',
  ]) {
    console.log(`> ${line}`);
    console.log(todos.run(line, today));
  }

  console.log('\nreloaded from disk:');
  console.log(new TodoList(path).render(today));
} catch (err) {
  console.log('error:', err.message);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
