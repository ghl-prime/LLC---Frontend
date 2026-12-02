import { z } from 'zod';

import { API_URL, REQUEST_TIMEOUT_MS, REVALIDATE_SECONDS } from './config';
import { metaSchema } from './schemas';
import type { ApiResult } from './types';

type Query = Record<string, string | number | boolean | undefined>;

interface GetOptions {
    tags: ReadonlyArray<string>;
    query?: Query;
    revalidate?: number;
}

/** After a network failure or timeout, skip the API for a short while so a dead backend cannot slow every render. */
const COOLDOWN_MS = 15_000;
let downUntil = 0;

const envelope = z.object({ success: z.literal(true), data: z.unknown(), meta: metaSchema.nullish() });

/**
 * GET a public endpoint and validate `data` with `schema`. Never throws: a down API, a timeout, a non-2xx status or
 * a payload that does not match the schema all resolve to `{ ok: false }` so callers can use their static fallback.
 */
export async function apiGet<S extends z.ZodType>(
    path: string,
    schema: S,
    { tags, query, revalidate = REVALIDATE_SECONDS }: GetOptions
): Promise<ApiResult<z.output<S>>> {
    if (!API_URL || Date.now() < downUntil) return { ok: false, reason: 'error' };

    const url = new URL(`${API_URL}${path}`);
    for (const [key, value] of Object.entries(query ?? {})) {
        if (value !== undefined && value !== '') url.searchParams.set(key, String(value));
    }

    try {
        const response = await fetch(url, {
            headers: { Accept: 'application/json' },
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
            next: { revalidate, tags: [...tags] }
        });
        if (response.status === 404) return { ok: false, reason: 'not-found' };
        if (!response.ok) return { ok: false, reason: 'error' };

        const body = envelope.safeParse(await response.json());
        if (!body.success) return { ok: false, reason: 'error' };
        const parsed = schema.safeParse(body.data.data);
        if (!parsed.success) {
            console.warn(`[api] ${path}: unexpected response shape`);
            return { ok: false, reason: 'error' };
        }
        return { ok: true, data: parsed.data as z.output<S>, meta: body.data.meta ?? undefined };
    } catch {
        downUntil = Date.now() + COOLDOWN_MS;
        return { ok: false, reason: 'error' };
    }
}

/** True while the production build is prerendering (the API being offline must never fail the build). */
export const isBuildPhase = process.env.NEXT_PHASE === 'phase-production-build';
