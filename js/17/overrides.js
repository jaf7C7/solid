// applyOverrides copies APP_* variables from env into settings, converting
// APP_MAX_UPLOAD_MB to "maxUploadMb", and returns settings.
export function applyOverrides(settings, env) {
  for (const [name, raw] of Object.entries(env)) {
    if (!name.startsWith('APP_')) continue;
    const key = name
      .slice(4)
      .toLowerCase()
      .replace(/_([a-z])/g, (_, c) => c.toUpperCase());
    const value = /^\d+$/.test(raw) ? Number(raw) : raw === 'true' ? true : raw === 'false' ? false : raw;
    settings.set(key, value);
  }
  return settings;
}

// describe returns the settings as sorted "key=value" lines.
export function describe(settings) {
  return [...settings.keys()].sort().map((k) => `${k}=${JSON.stringify(settings.get(k))}`);
}
