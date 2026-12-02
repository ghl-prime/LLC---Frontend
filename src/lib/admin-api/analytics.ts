/**
 * Cookieless website analytics (backend module `analytics`, /api/v1/admin/analytics). Read-only, editor and above.
 */

export const ANALYTICS_BASE = '/admin/analytics';

export type Channel = 'direct' | 'search' | 'social' | 'ai' | 'email' | 'campaign' | 'referral' | 'internal';

export const CHANNEL_LABEL: Record<Channel, string> = {
    direct: 'Direct',
    search: 'Search engines',
    social: 'Social',
    ai: 'AI assistants',
    email: 'Email',
    campaign: 'Campaigns (utm)',
    referral: 'Other websites',
    internal: 'Internal'
};

export interface AnalyticsSummary {
    visitors: number;
    sessions: number;
    pageviews: number;
    viewsPerSession: number;
    bounceRate: number;
    avgEngagementMs: number;
}

export interface AnalyticsOverview {
    range: { from: string; to: string; days: number };
    current: AnalyticsSummary;
    previous: AnalyticsSummary;
    change: Record<keyof AnalyticsSummary, number | null>;
}

export interface SeriesPoint {
    key: string;
    pageviews: number;
    visitors: number;
    sessions: number;
}

export interface AnalyticsReport {
    overview: AnalyticsOverview;
    timeseries: { interval: 'day' | 'hour'; points: SeriesPoint[] };
    pages: {
        path: string;
        title: string | null;
        pageviews: number;
        /** Same as uniqueVisitors (kept for compatibility). */
        visitors: number;
        /** Distinct visitors of the page; a returning person counts once per day. */
        uniqueVisitors: number;
        /** Distinct (session, page) pairs. */
        uniquePageviews: number;
        entries: number;
        avgTimeMs: number | null;
    }[];
    entryPages: { path: string; sessions: number; visitors: number; uniqueVisitors: number }[];
    referrers: { host: string; channel: Channel; name: string | null; sessions: number; visitors: number }[];
    sources: {
        channels: { channel: Channel; sessions: number; visitors: number }[];
        sources: { channel: Channel; name: string; sessions: number; visitors: number }[];
        aiAssistants: { channel: Channel; name: string; sessions: number; visitors: number }[];
    };
    tech: Record<'devices' | 'browsers' | 'os', { name: string; sessions: number; visitors: number }[]>;
    countries: { country: string | null; sessions: number; visitors: number }[];
    enabled: boolean;
}

export interface AnalyticsRealtime {
    activeVisitors: number;
    pageviewsLast30Minutes: number;
    pages: { path: string; visitors: number }[];
    windowMinutes: number;
}

export interface CrawlerReport {
    total: number;
    aiTotal: number;
    byBot: { bot: string; hits: number; category: string; ai: boolean; lastSeen: string }[];
    byPath: { path: string; hits: number; aiHits: number; bots: string[] }[];
    byDay: { key: string; hits: number; aiHits: number }[];
    ingestConfigured: boolean;
}

export type RangeParams = { days: number } | { from: string; to: string };
export type ExportKind = 'daily' | 'pages' | 'sources' | 'crawlers';
