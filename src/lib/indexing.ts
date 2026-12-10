import type { Metadata } from 'next';

/**
 * Search indexing switch. Off (noindex, nofollow on every page) unless `NEXT_PUBLIC_SITE_INDEXABLE=true`, so a
 * staging or pre-launch build can never be indexed by accident. Also read by `next.config.ts` for the
 * `X-Robots-Tag` header.
 */
export const SITE_INDEXABLE = process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true';

export const NO_INDEX_ROBOTS: NonNullable<Metadata['robots']> = {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false }
};
