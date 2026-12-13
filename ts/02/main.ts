import { Library } from './library.ts';

const library = new Library();
library.addBook({ isbn: '978-0262033848', title: 'Introduction to Algorithms' });
library.addBook({ isbn: '978-0134685991', title: 'Effective Java' });
library.addBook({ isbn: '978-0201633610', title: 'Design Patterns' });

const attempts: Array<() => unknown> = [
  () => library.lend('978-0262033848', 'm1', '2026-01-05'),
  () => library.lend('978-0134685991', 'm2', '2026-02-20'),
  () => library.lend('978-0262033848', 'm2', '2026-02-20'),
  () => library.lend('978-0000000000', 'm1', '2026-02-20'),
];
for (const attempt of attempts) {
  try {
    const loan = attempt() as { isbn: string; dueOn: string };
    console.log(`lent ${loan.isbn}, due ${loan.dueOn}`);
  } catch (err) {
    console.log('error:', (err as Error).message);
  }
}

for (const notice of library.overdueNotices('2026-02-06')) {
  console.log(`---\n${notice}`);
}

const saved = library.toJSON();
const restored = Library.fromJSON(saved);
console.log('---');
console.log('fine on return:', restored.giveBack('978-0262033848', '2026-03-05'));
console.log('fine on return:', restored.giveBack('978-0134685991', '2026-03-05'));
