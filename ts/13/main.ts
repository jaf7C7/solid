import { ApiClient, type HttpRequest, type HttpResponse } from './client.ts';

// A scripted stand-in for the real API.
let clock = 0;
let tokens = 0;
const script: Record<string, number[]> = {
  '/orders/1': [200],
  '/orders/2': [503, 502, 200],
  '/orders/3': [401, 200],
  '/orders/4': [500, 500, 500],
};
const log: string[] = [];

async function transport(req: HttpRequest): Promise<HttpResponse> {
  const path = new URL(req.url).pathname;
  log.push(`${req.method} ${path}`);
  if (path === '/oauth/token') {
    return { status: 200, body: JSON.stringify({ access_token: `token-${++tokens}` }) };
  }
  const status = script[path]?.shift() ?? 404;
  return { status, body: status === 200 ? JSON.stringify({ id: path.split('/').pop(), total: 1999 }) : '' };
}

const client = new ApiClient({
  baseUrl: 'https://api.example.com',
  clientId: 'shop',
  clientSecret: 's3cret',
  transport,
  now: () => clock,
  sleep: async (ms) => {
    log.push(`sleep ${ms}ms`);
  },
});

for (const path of ['/orders/1', '/orders/1', '/orders/2', '/orders/3', '/orders/4', '/orders/9']) {
  try {
    console.log(path, '->', JSON.stringify(await client.get(path)));
  } catch (err) {
    console.log(path, '-> error:', (err as Error).message);
  }
  clock += 1000;
}
console.log('transport log:', log.join(', '));
console.log('stats:', JSON.stringify(client.stats));
