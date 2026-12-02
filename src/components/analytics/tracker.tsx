'use client';

import { useEffect, useRef } from 'react';

import { usePathname, useSearchParams } from 'next/navigation';

/**
 * Cookieless page-view tracker for the public website. Sends a pageview on every route change and the visible time
 * on the page (engagement) when the visitor navigates away or hides the tab. No cookies, localStorage or client
 * identifiers: the backend derives a daily-rotating anonymous id. Skipped when Do Not Track / Global Privacy Control
 * is on, on admin routes, and on localhost unless NEXT_PUBLIC_ANALYTICS_DEV=true.
 */
const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api/v1').replace(/\/+$/, '');
const ENDPOINT = `${API_URL}/analytics/collect`;
const EXCLUDED = /^\/(dashboard|login|admin|forgot-password|reset-password)(\/|$)/;

type Payload =
    | { type: 'pageview'; url: string; title?: string; referrer?: string; screenWidth?: number }
    | { type: 'engagement'; url: string; durationMs: number };

const trackingAllowed = (): boolean => {
    if (typeof window === 'undefined') return false;
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean; msDoNotTrack?: string };
    const dnt = nav.doNotTrack ?? (window as Window & { doNotTrack?: string }).doNotTrack ?? nav.msDoNotTrack;
    if (dnt === '1' || dnt === 'yes' || nav.globalPrivacyControl === true) return false;
    if (
        /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) &&
        process.env.NEXT_PUBLIC_ANALYTICS_DEV !== 'true'
    )
        return false;
    return true;
};

const send = (payload: Payload) => {
    const body = JSON.stringify(payload);
    try {
        // text/plain keeps it a CORS "simple" request (no preflight); credentials are never sent.
        void fetch(ENDPOINT, {
            method: 'POST',
            body,
            keepalive: true,
            credentials: 'omit',
            headers: { 'content-type': 'text/plain' }
        }).catch(() => undefined);
    } catch {
        navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: 'text/plain' }));
    }
};

export function AnalyticsTracker() {
    const pathname = usePathname();
    const search = useSearchParams().toString();
    const state = useRef({ url: '', visibleSince: 0, accumulated: 0, first: true });

    // Engagement: count visible time, flush it when the page is hidden or left.
    useEffect(() => {
        if (!trackingAllowed()) return;
        const s = state.current;
        const flush = () => {
            const total = s.accumulated + (s.visibleSince ? Date.now() - s.visibleSince : 0);
            s.accumulated = 0;
            s.visibleSince = document.visibilityState === 'visible' ? Date.now() : 0;
            if (s.url && total >= 1000)
                send({ type: 'engagement', url: s.url, durationMs: Math.min(total, 4 * 3_600_000) });
        };
        const onVisibility = () => {
            if (document.visibilityState === 'hidden') flush();
            else s.visibleSince = Date.now();
        };
        document.addEventListener('visibilitychange', onVisibility);
        window.addEventListener('pagehide', flush);
        return () => {
            document.removeEventListener('visibilitychange', onVisibility);
            window.removeEventListener('pagehide', flush);
        };
    }, []);

    // Pageview on every route change (flushing the previous page's engagement first).
    useEffect(() => {
        if (!trackingAllowed() || EXCLUDED.test(pathname)) return;
        const s = state.current;
        const url = `${pathname}${search ? `?${search}` : ''}`;
        // Deferred so the new page can set its <title> (and so a StrictMode re-run does not double count).
        const id = setTimeout(() => {
            if (url === s.url) return;
            if (s.url) {
                const total = s.accumulated + (s.visibleSince ? Date.now() - s.visibleSince : 0);
                if (total >= 1000) send({ type: 'engagement', url: s.url, durationMs: Math.min(total, 4 * 3_600_000) });
            }
            s.url = url;
            s.accumulated = 0;
            s.visibleSince = document.visibilityState === 'visible' ? Date.now() : 0;
            send({
                type: 'pageview',
                url,
                title: document.title.slice(0, 300) || undefined,
                referrer: s.first && document.referrer ? document.referrer.slice(0, 1000) : undefined,
                screenWidth: Math.round(window.screen?.width || window.innerWidth) || undefined
            });
            s.first = false;
        }, 50);
        return () => clearTimeout(id);
    }, [pathname, search]);

    return null;
}
