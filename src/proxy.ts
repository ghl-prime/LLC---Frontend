import { type NextFetchEvent, type NextRequest, NextResponse } from 'next/server';

/**
 * Logs requests from known AI and search crawlers (GPTBot, ClaudeBot, PerplexityBot, Googlebot, ...) to the backend
 * analytics (POST /analytics/crawler). Fire-and-forget: the page response is never delayed or changed. Crawlers do
 * not run JavaScript, so the browser tracker cannot see them. Needs ANALYTICS_INGEST_SECRET (server-only).
 */
const CRAWLER_UA =
    /GPTBot|OAI-SearchBot|ChatGPT-User|Claude-User|Claude-SearchBot|ClaudeBot|anthropic-ai|Claude-Web|Perplexity-User|PerplexityBot|Google-Extended|Google-CloudVertexBot|Applebot|CCBot|Bytespider|Amazonbot|meta-externalagent|meta-externalfetcher|DuckAssistBot|MistralAI-User|YouBot|cohere-ai|Diffbot|Googlebot|Google-InspectionTool|bingbot|DuckDuckBot|YandexBot|Baiduspider|facebookexternalhit|LinkedInBot|Twitterbot/i;
const EXCLUDED = /^\/(dashboard|login|admin|forgot-password|reset-password)(\/|$)/;

const API_URL = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1').replace(
    /\/+$/,
    ''
);

export function proxy(request: NextRequest, event: NextFetchEvent) {
    const secret = process.env.ANALYTICS_INGEST_SECRET;
    const userAgent = request.headers.get('user-agent') ?? '';
    const { pathname } = request.nextUrl;
    if (secret && CRAWLER_UA.test(userAgent) && !EXCLUDED.test(pathname) && request.method === 'GET') {
        const hit = fetch(`${API_URL}/analytics/crawler`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-analytics-secret': secret },
            body: JSON.stringify({ userAgent: userAgent.slice(0, 1000), path: pathname.slice(0, 1000) }),
            signal: AbortSignal.timeout(3000),
            cache: 'no-store'
        }).catch(() => undefined);
        event.waitUntil(hit);
    }
    return NextResponse.next();
}

export const config = {
    // Pages plus robots.txt / sitemap.xml / llms.txt; never the API, Next internals or static assets.
    matcher: [
        '/((?!api|_next/static|_next/image|_next/data|images|fonts|uploads|favicon\\.ico|.*\\.(?:png|jpe?g|gif|webp|avif|svg|ico|css|js|map|woff2?|ttf|otf|mp4|webm|pdf|json)$).*)'
    ]
};
