import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadCatalogue } from './catalogue.js';
import { FixtureSource, JsonFileSource } from './sources.js';

const dir = mkdtempSync(join(tmpdir(), 'catalogue-'));
const file = join(dir, 'products.json');
writeFileSync(
  file,
  JSON.stringify([
    { name: 'Teapot', active: true },
    { name: 'Kettle', active: false },
  ]),
);

async function show(label, sources) {
  try {
    const { products, errors } = await loadCatalogue(sources);
    console.log(`${label}: ${products.map((p) => p.name).join(', ')}`);
    for (const e of errors) console.log(`  source failed: ${e}`);
  } catch (err) {
    console.log(`${label}: error: ${err.message}`);
  }
}

try {
  await show('file + missing file', [new JsonFileSource(file), new JsonFileSource(join(dir, 'missing.json'))]);
  await show(
    'file + fixtures',
    [new JsonFileSource(file), new FixtureSource([{ name: 'Mug', active: true }, { name: 'Cosy', active: true }])],
  );
} finally {
  rmSync(dir, { recursive: true, force: true });
}
