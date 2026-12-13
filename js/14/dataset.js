// Dataset is a collection of numeric readings. It is iterable, and can be
// iterated as many times as needed.
export class Dataset {
  constructor(values) {
    this.values = values;
  }

  get size() {
    return this.values.length;
  }

  *[Symbol.iterator]() {
    yield* this.values;
  }
}

// TextDataset reads one reading per line from text, parsing each line only
// when it's needed so that large exports don't have to be parsed up front.
export class TextDataset extends Dataset {
  constructor(text) {
    super([]);
    this.lines = text.split('\n').filter((l) => l.trim() !== '');
    this.position = 0;
  }

  get size() {
    return this.lines.length;
  }

  *[Symbol.iterator]() {
    while (this.position < this.lines.length) {
      yield Number(this.lines[this.position++]);
    }
  }
}
