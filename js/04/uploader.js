export class Uploader {
  // listener is told about everything that happens during an upload.
  constructor(listener, { chunkSize = 4, flakyChunks = [] } = {}) {
    this.listener = listener;
    this.chunkSize = chunkSize;
    this.flakyChunks = new Set(flakyChunks);
  }

  upload(name, data) {
    const chunks = Math.ceil(data.length / this.chunkSize);
    this.listener.onStart(name, data.length);

    for (let i = 0; i < chunks; i++) {
      if (this.flakyChunks.has(i)) {
        this.flakyChunks.delete(i);
        this.listener.onRetry(name, i, 'connection reset');
      }
      if (data.slice(i * this.chunkSize, (i + 1) * this.chunkSize).includes('\0')) {
        this.listener.onError(name, new Error(`chunk ${i} is corrupt`));
        return false;
      }
      this.listener.onChunk(name, i, chunks);
      this.listener.onProgress(name, Math.round(((i + 1) / chunks) * 100));
    }

    this.listener.onComplete(name, `https://files.example.com/${encodeURIComponent(name)}`);
    return true;
  }
}
