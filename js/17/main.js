import { applyOverrides, describe } from './overrides.js';
import { ReadOnlySettings } from './settings.js';

const defaults = [
  ['maxUploadMb', 10],
  ['theme', 'light'],
  ['signupsOpen', true],
];
const env = { HOME: '/home/app', APP_MAX_UPLOAD_MB: '50', APP_SIGNUPS_OPEN: 'false' };

console.log('Map:');
for (const line of describe(applyOverrides(new Map(defaults), env))) {
  console.log(`  ${line}`);
}

console.log('ReadOnlySettings:');
try {
  for (const line of describe(applyOverrides(new ReadOnlySettings(defaults), env))) {
    console.log(`  ${line}`);
  }
} catch (err) {
  console.log('  error:', err.message);
}
