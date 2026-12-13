export type Row = Record<string, string | number>;

const DATA: Record<string, Row[]> = {
  invoices: [
    { id: 'INV-1', dueOn: '2026-02-01', paid: 1 },
    { id: 'INV-2', dueOn: '2026-02-15', paid: 0 },
    { id: 'INV-3', dueOn: '2026-03-20', paid: 0 },
  ],
};

// Connection talks to the database. query can be called at any time; the
// connection opens itself the first time it's needed.
export class Connection {
  readonly events: string[] = [];
  private connected = false;

  query(table: string): Row[] {
    if (!this.connected) {
      this.connected = true;
      this.events.push('connect');
    }
    this.events.push(`select ${table}`);
    return (DATA[table] ?? []).map((row) => ({ ...row }));
  }
}

// PooledConnection borrows a connection from a shared pool, so many requests
// can share a few real connections.
export class PooledConnection extends Connection {
  private leased = false;

  acquire(): void {
    this.leased = true;
    this.events.push('acquire');
  }

  release(): void {
    this.leased = false;
    this.events.push('release');
  }

  override query(table: string): Row[] {
    if (!this.leased) {
      throw new Error('call acquire() before query()');
    }
    return super.query(table);
  }
}
