import { Uploader } from './uploader.js';

const progressBar = {
  onStart: (name, bytes) => console.log(`[bar] ${name}: starting (${bytes} bytes)`),
  onChunk: () => {},
  onProgress: (name, pct) => console.log(`[bar] ${name}: ${'#'.repeat(pct / 10).padEnd(10, '.')} ${pct}%`),
  onRetry: (name, chunk, why) => console.log(`[bar] ${name}: retrying chunk ${chunk} (${why})`),
  onError: (name, err) => console.log(`[bar] ${name}: failed: ${err.message}`),
  onComplete: (name, url) => console.log(`[bar] ${name}: done -> ${url}`),
};

new Uploader(progressBar, { flakyChunks: [1] }).upload('notes.txt', 'hello, world!');
new Uploader(progressBar).upload('broken.bin', 'abcd\0efg');

// The "share link" feature only needs to know when an upload has finished.
const shareLink = {
  onStart() {},
  onChunk() {},
  onProgress() {},
  onRetry() {},
  onError() {},
  onComplete: (name, url) => console.log(`[share] copy link for ${name}: ${url}`),
};
new Uploader(shareLink).upload('photo.jpg', 'jpegdata');

// The audit log only needs to know about failures.
const auditLog = {
  onError: (name, err) => console.log(`[audit] upload of ${name} failed: ${err.message}`),
};
try {
  new Uploader(auditLog).upload('broken.bin', 'abcd\0efg');
} catch (err) {
  console.log('error:', err.message);
}
