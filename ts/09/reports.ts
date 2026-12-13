export interface Sale {
  product: string;
  quantity: number;
  pricePence: number;
}

export interface StockLine {
  product: string;
  onHand: number;
  reorderAt: number;
}

const money = (pence: number): string => `£${(pence / 100).toFixed(2)}`;

export abstract class Report {
  abstract title(): string;
  abstract headings(): string[];
  abstract rows(): string[][];

  render(): string {
    const table = [this.headings(), ...this.rows()];
    const widths = table[0].map((_, i) => Math.max(...table.map((r) => r[i].length)));
    const lines = [this.title(), '='.repeat(this.title().length)];
    for (const row of table) {
      lines.push(row.map((cell, i) => cell.padEnd(widths[i])).join('  ').trimEnd());
    }

    if (this instanceof SalesReport) {
      lines.push(`Total revenue: ${money(this.sales.reduce((sum, s) => sum + s.quantity * s.pricePence, 0))}`);
    } else if (this instanceof StockReport) {
      const low = this.stock.filter((s) => s.onHand <= s.reorderAt).map((s) => s.product);
      lines.push(`Reorder now: ${low.join(', ') || 'nothing'}`);
    }
    return lines.join('\n');
  }
}

export class SalesReport extends Report {
  sales: Sale[];

  constructor(sales: Sale[]) {
    super();
    this.sales = sales;
  }

  title(): string {
    return 'Sales';
  }

  headings(): string[] {
    return ['Product', 'Qty', 'Revenue'];
  }

  rows(): string[][] {
    return this.sales.map((s) => [s.product, String(s.quantity), money(s.quantity * s.pricePence)]);
  }
}

export class StockReport extends Report {
  stock: StockLine[];

  constructor(stock: StockLine[]) {
    super();
    this.stock = stock;
  }

  title(): string {
    return 'Stock';
  }

  headings(): string[] {
    return ['Product', 'On hand', 'Reorder at'];
  }

  rows(): string[][] {
    return this.stock.map((s) => [s.product, String(s.onHand), String(s.reorderAt)]);
  }
}
