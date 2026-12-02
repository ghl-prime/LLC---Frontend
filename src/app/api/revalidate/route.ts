import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

import { createHash, timingSafeEqual } from 'node:crypto';
import { z } from 'zod';

/**
 * On-demand revalidation, called by the backend after dashboard edits (`FRONTEND_REVALIDATE_URL`):
 *   POST /api/revalidate   header `x-revalidate-secret: <REVALIDATE_SECRET>`   body `{ "paths": [...], "tags": [...] }`
 * The secret may also be sent as `?secret=`. It is compared in constant time; without `REVALIDATE_SECRET` the route
 * is disabled.
 */
const bodySchema = z.object({
    paths: z.array(z.string().startsWith('/').max(300)).max(200).default([]),
    tags: z.array(z.string().min(1).max(120)).max(100).default([])
});

const digest = (value: string): Buffer => createHash('sha256').update(value).digest();

function secretMatches(provided: string | null, expected: string): boolean {
    if (!provided) return false;
    // Hashing first gives equal-length buffers, so the comparison is constant-time whatever the input length.
    return timingSafeEqual(digest(provided), digest(expected));
}

export async function POST(request: Request): Promise<NextResponse> {
    const expected = process.env.REVALIDATE_SECRET;
    if (!expected) return NextResponse.json({ ok: false, message: 'Revalidation is not configured' }, { status: 503 });

    const provided = request.headers.get('x-revalidate-secret') ?? new URL(request.url).searchParams.get('secret');
    if (!secretMatches(provided, expected)) {
        return NextResponse.json({ ok: false, message: 'Unauthorized' }, { status: 401 });
    }

    const parsed = bodySchema.safeParse(await request.json().catch(() => ({})));
    if (!parsed.success) return NextResponse.json({ ok: false, message: 'Invalid body' }, { status: 400 });
    const { paths, tags } = parsed.data;

    // A saved SEO row (`seo:<path>`) also feeds the sitemap, which is tagged plain `seo`.
    const expire = new Set(tags);
    if (tags.some((tag) => tag.startsWith('seo:'))) expire.add('seo');
    for (const tag of expire) revalidateTag(tag, { expire: 0 });
    for (const path of paths) revalidatePath(path);
    return NextResponse.json({ ok: true, revalidated: { paths, tags } });
}
