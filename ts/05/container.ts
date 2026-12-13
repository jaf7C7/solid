// container is the app-wide registry of services, filled in at startup.
const services = new Map<string, unknown>();

export const container = {
  register(name: string, service: unknown): void {
    services.set(name, service);
  },

  resolve<T>(name: string): T {
    if (!services.has(name)) {
      throw new Error(`no service registered as "${name}"`);
    }
    return services.get(name) as T;
  },

  reset(): void {
    services.clear();
  },
};
