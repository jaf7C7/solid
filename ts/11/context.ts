// AppContext is everything a component might need from the running app.
export interface AppContext {
  user: { id: string; name: string; locale: string; roles: string[] };
  theme: { primary: string; radiusPx: number; font: string };
  router: { current: string; navigate(path: string): void };
  i18n: { t(key: string): string };
  flags: Record<string, boolean>;
  analytics: { track(event: string, props?: Record<string, string>): void };
}
