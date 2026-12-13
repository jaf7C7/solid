import { readFile } from 'node:fs/promises';

// ProductSource is where the catalogue gets products from. fetchAll returns a
// Promise that resolves to an array of products.
export class ProductSource {
  async fetchAll() {
    throw new Error('fetchAll not implemented');
  }
}

export class JsonFileSource extends ProductSource {
  constructor(path) {
    super();
    this.path = path;
  }

  async fetchAll() {
    return JSON.parse(await readFile(this.path, 'utf8'));
  }
}

// FixtureSource serves a fixed list of products, for demos and local
// development.
export class FixtureSource extends ProductSource {
  constructor(products) {
    super();
    this.products = products;
  }

  fetchAll() {
    return this.products;
  }
}
