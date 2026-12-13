import { test } from 'node:test';
import { checkGolden } from '../testutil/golden.js';

test('output matches testdata/output.golden', () => {
  checkGolden(import.meta.dirname);
});
