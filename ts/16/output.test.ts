import { test } from 'node:test';
import { checkGolden } from '../testutil/golden.ts';

test('output matches testdata/output.golden', () => {
  checkGolden(import.meta.dirname);
});
