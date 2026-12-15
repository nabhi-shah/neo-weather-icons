interface NeoWeatherApiConfig {
    /**
     * Allowed CORS origins. Pass `['*']` (default) for public CDN delivery,
     * or an explicit allowlist such as `['https://app.example.com']` for locked app backends.
     */
    allowedOrigins?: string[];
    /**
     * Optional API keys (`Authorization: Bearer <key>` or `X-API-Key: <key>`).
     * When non-empty, unauthenticated requests receive `401 Unauthorized`.
     */
    apiKeys?: string[];
    /**
     * Max requests per client IP per 60-second sliding window. Default: 240.
     */
    rateLimitPerMinute?: number;
    /**
     * Optional path prefix if mounted under a sub-route (e.g. `'/api/weather-icons'`). Default: `''`.
     */
    basePath?: string;
}
/**
 * Creates a standards-based Web Fetch (`(req: Request) => Promise<Response>`) Edge API handler
 * compatible with Cloudflare Workers, Netlify Edge Functions, Vercel Edge, Deno Deploy, and Bun.serve.
 */
declare function createNeoWeatherApiHandler(config?: NeoWeatherApiConfig): (req: Request) => Promise<Response>;
/**
 * Ready-to-deploy default Edge handler reading security policy from `env` or `process.env`.
 */
declare function createEdgeHandlerFromEnv(env?: Record<string, string | undefined>): (req: Request) => Promise<Response>;
declare const _default: {
    fetch(request: Request, env?: Record<string, string | undefined>): Promise<Response>;
};

export { type NeoWeatherApiConfig, createEdgeHandlerFromEnv, createNeoWeatherApiHandler, _default as default };
