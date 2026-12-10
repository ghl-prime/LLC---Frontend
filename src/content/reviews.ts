import type { LinkAction } from '@/types';

export const reviewsMetadata = {
    title: 'Student Reviews',
    description:
        'Read what students say about London Language Club: real Google reviews of our free UK university admissions advice and support.'
} as const;

/** Dedicated reviews page (About → Student Reviews). The reviews themselves come from the testimonials collection. */
export const reviewsPage = {
    eyebrow: 'Student Reviews',
    title: 'What Our Students Say About LLC',
    description:
        'Every review here was written by a student we helped, from choosing a course to enrolment day. Read their words, then leave your own on Google.',
    writeCta: { label: 'Write a review on Google', href: '' } satisfies LinkAction,
    consultCta: { label: 'Book a Free Consultation', href: '/contact' } satisfies LinkAction,
    ratingLabel: 'Google rating',
    allReviewsLabel: 'Read all reviews on Google',
    featuredLabel: 'Featured review',
    wallTitle: 'In Their Own Words'
};
