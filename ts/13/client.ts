export interface HttpRequest {
  method: 'GET' | 'POST';
  url: string;
  headers: Record<string, string>;
  body?: string;
}

export interface HttpResponse {
  status: number;
  body: string;
}

export type Transport = (req: HttpRequest) => Promise<HttpResponse>;

export interface ClientOptions {
  baseUrl: string;
  clientId: string;
  clientSecret: string;
  transport: Transport;
  now: () => number;
  sleep: (ms: number) => Promise<void>;
}

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const MAX_ATTEMPTS = 3;
const CACHE_TTL_MS = 60_000;

export class ApiClient {
  private opts: ClientOptions;
  private token: string | null = null;
  private cache = new Map<string, { expires: number; value: unknown }>();
  readonly stats = { requests: 0, retries: 0, cacheHits: 0, tokenRefreshes: 0 };

  constructor(opts: ClientOptions) {
    this.opts = opts;
  }

  async get<T>(path: string): Promise<T> {
    const cached = this.cache.get(path);
    if (cached && cached.expires > this.opts.now()) {
      this.stats.cacheHits++;
      return cached.value as T;
    }

    let refreshed = false;
    for (let attempt = 1; ; attempt++) {
      if (!this.token) {
        await this.refreshToken();
      }
      this.stats.requests++;
      const res = await this.opts.transport({
        method: 'GET',
        url: `${this.opts.baseUrl}${path}`,
        headers: { authorization: `Bearer ${this.token}`, accept: 'application/json' },
      });

      if (res.status === 401 && !refreshed) {
        this.token = null;
        refreshed = true;
        continue;
      }
      if (res.status >= 500 && attempt < MAX_ATTEMPTS) {
        this.stats.retries++;
        await this.opts.sleep(100 * 2 ** (attempt - 1));
        continue;
      }
      if (res.status !== 200) {
        throw new ApiError(res.status, `GET ${path} failed with ${res.status}`);
      }

      const value = JSON.parse(res.body) as T;
      this.cache.set(path, { expires: this.opts.now() + CACHE_TTL_MS, value });
      return value;
    }
  }

  private async refreshToken(): Promise<void> {
    this.stats.tokenRefreshes++;
    const res = await this.opts.transport({
      method: 'POST',
      url: `${this.opts.baseUrl}/oauth/token`,
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: `grant_type=client_credentials&client_id=${this.opts.clientId}&client_secret=${this.opts.clientSecret}`,
    });
    if (res.status !== 200) {
      throw new ApiError(res.status, 'could not get an access token');
    }
    this.token = (JSON.parse(res.body) as { access_token: string }).access_token;
  }
}
