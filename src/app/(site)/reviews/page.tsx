import type { Metadata } from 'next';

import { ReviewsPageSections } from '@/components/pages/reviews';
import { CtaBanner } from '@/components/shared';
import { PageJsonLd } from '@/components/shared/json-ld';
import { reviewsMetadata } from '@/content/reviews';
import { buildMetadata } from '@/lib/api';

export function generateMetadata(): Promise<Metadata> {
    return buildMetadata('/reviews', {
        title: reviewsMetadata.title,
        description: reviewsMetadata.description,
        alternates: { canonical: '/reviews' },
        openGraph: { title: reviewsMetadata.title, description: reviewsMetadata.description, url: '/reviews' }
    });
}

export default function ReviewsPage() {
    return (
        <>
            <ReviewsPageSections />
            <CtaBanner containerSize='wide' />
            <PageJsonLd
                path='/reviews'
                breadcrumb={[
                    { name: 'About Us', path: '/about-us' },
                    { name: 'Student Reviews', path: '/reviews' }
                ]}
            />
        </>
    );
}
