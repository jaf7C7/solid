export interface Book {
  isbn: string;
  title: string;
}

export interface Loan {
  isbn: string;
  memberId: string;
  borrowedOn: string;
  dueOn: string;
  returnedOn?: string;
}

const LOAN_DAYS = 21;
const MAX_LOANS_PER_MEMBER = 3;
const FINE_PER_DAY_PENCE = 25;
const MAX_FINE_PENCE = 1000;

function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
}

export class Library {
  private books = new Map<string, Book>();
  private loans: Loan[] = [];

  addBook(book: Book): void {
    this.books.set(book.isbn, book);
  }

  lend(isbn: string, memberId: string, today: string): Loan {
    if (!this.books.has(isbn)) {
      throw new Error(`no book with ISBN ${isbn}`);
    }
    if (this.loans.some((l) => l.isbn === isbn && !l.returnedOn)) {
      throw new Error(`"${this.books.get(isbn)!.title}" is already on loan`);
    }
    const active = this.loans.filter((l) => l.memberId === memberId && !l.returnedOn);
    if (active.length >= MAX_LOANS_PER_MEMBER) {
      throw new Error(`member ${memberId} already has ${MAX_LOANS_PER_MEMBER} books`);
    }
    const loan: Loan = { isbn, memberId, borrowedOn: today, dueOn: addDays(today, LOAN_DAYS) };
    this.loans.push(loan);
    return loan;
  }

  // giveBack records a return and returns the fine owed, in pence.
  giveBack(isbn: string, today: string): number {
    const loan = this.loans.find((l) => l.isbn === isbn && !l.returnedOn);
    if (!loan) {
      throw new Error(`no active loan for ${isbn}`);
    }
    loan.returnedOn = today;
    return this.fineFor(loan, today);
  }

  fineFor(loan: Loan, today: string): number {
    const late = daysBetween(loan.dueOn, loan.returnedOn ?? today);
    return late > 0 ? Math.min(late * FINE_PER_DAY_PENCE, MAX_FINE_PENCE) : 0;
  }

  overdueNotices(today: string): string[] {
    return this.loans
      .filter((l) => !l.returnedOn && l.dueOn < today)
      .map((l) => {
        const title = this.books.get(l.isbn)!.title;
        const fine = (this.fineFor(l, today) / 100).toFixed(2);
        return (
          `Dear member ${l.memberId},\n` +
          `"${title}" was due back on ${l.dueOn}. Please return it as soon as you can.\n` +
          `Fines so far: £${fine} (25p a day, up to £10).`
        );
      });
  }

  toJSON(): string {
    return JSON.stringify({ books: [...this.books.values()], loans: this.loans });
  }

  static fromJSON(json: string): Library {
    const data = JSON.parse(json) as { books: Book[]; loans: Loan[] };
    const library = new Library();
    for (const b of data.books) library.addBook(b);
    library.loans = data.loans;
    return library;
  }
}
