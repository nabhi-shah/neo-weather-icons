import { createEdgeHandlerFromEnv } from '../../src/edge';

export default async (request: Request, context: { ip?: string }) => {
  const env: Record<string, string | undefined> = {
    ALLOWED_ORIGINS: (globalThis as unknown as { Netlify?: { env?: { get(k: string): string | undefined } } }).Netlify?.env?.get('ALLOWED_ORIGINS'),
    NEO_WEATHER_API_KEYS: (globalThis as unknown as { Netlify?: { env?: { get(k: string): string | undefined } } }).Netlify?.env?.get('NEO_WEATHER_API_KEYS'),
    RATE_LIMIT_PER_MINUTE: (globalThis as unknown as { Netlify?: { env?: { get(k: string): string | undefined } } }).Netlify?.env?.get('RATE_LIMIT_PER_MINUTE'),
  };
  const handler = createEdgeHandlerFromEnv(env);
  if (context?.ip && !request.headers.get('x-nf-client-connection-ip')) {
    const headers = new Headers(request.headers);
    headers.set('x-nf-client-connection-ip', context.ip);
    return handler(new Request(request, { headers }));
  }
  return handler(request);
};

export const config = {
  path: ['/v1/*'],
};
