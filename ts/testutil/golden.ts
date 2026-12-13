// Runs an exercise's main.ts and compares what it prints with
// testdata/output.golden.

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const escape = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const tempPath = new RegExp(`${escape(realpathSync(tmpdir()))}/[^/\\s"']+`, 'g');

// runMain runs main.ts in dir with a minimal, fixed environment and returns
// its standard output. Temporary directory paths are replaced with $TMP.
export function runMain(dir: string): string {
  const result = spawnSync(process.execPath, ['main.ts'], {
    cwd: dir,
    env: { PATH: process.env.PATH, TZ: 'UTC', LANG: 'C' },
    encoding: 'utf8',
  });
  let out = result.stdout.replace(tempPath, '$TMP');
  if (result.status !== 0) {
    out += `[exit code ${result.status}]\n`;
  }
  return out;
}

// checkGolden compares main.ts's output with testdata/output.golden, or
// rewrites the golden file when UPDATE_GOLDEN is set.
export function checkGolden(dir: string): void {
  const actual = runMain(dir);
  const path = join(dir, 'testdata', 'output.golden');

  if (process.env.UPDATE_GOLDEN) {
    mkdirSync(join(dir, 'testdata'), { recursive: true });
    writeFileSync(path, actual);
    return;
  }

  let expected: string;
  try {
    expected = readFileSync(path, 'utf8');
  } catch {
    assert.fail(`no golden file at ${path} (run with UPDATE_GOLDEN=1 to create it)`);
  }
  assert.equal(actual, expected);
}
