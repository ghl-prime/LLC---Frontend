import type { ImageAsset, LinkAction } from '@/types';

/** Images reused across several pages — all downloaded from the live site (see scripts/import-live-assets.mjs). */
export const sharedImages = {
    ctaBackdrop: { src: '/images/shared/cta-backdrop.webp', alt: '' },
    ctaStudents: { src: '/images/shared/cta-students.webp', alt: 'Smiling university students' },
    campus: { src: '/images/shared/uk-campus.webp', alt: 'UK university campus' },
    contactCardBackdrop: { src: '/images/shared/contact-card-backdrop.webp', alt: '' },
    graduate: { src: '/images/shared/graduate.webp', alt: 'UK university graduate' },
    studentsCollaborating: {
        src: '/images/shared/students-collaborating.webp',
        alt: 'Students collaborating with advisor'
    },
    studentsCorridor: { src: '/images/shared/students-corridor.webp', alt: 'University students talking in a corridor' }
} satisfies Record<string, ImageAsset>;

/** "We Offer Free Consultations" banner shown at the bottom of every page. */
export const ctaBanner = {
    eyebrow: 'Get in Touch',
    titleLight: 'We Offer',
    titleBold: 'Free Consultations',
    cta: { label: 'Contact Us', href: '/contact' } satisfies LinkAction,
    backdrop: sharedImages.ctaBackdrop,
    photo: sharedImages.ctaStudents
} as const;

/** "Reach Out" copy used by the Courses sidebar and the Career/Contact navy cards. */
export const reachOut = {
    title: 'Reach Out',
    text: 'Send us a message online, and one of our representatives will respond promptly.'
} as const;

/** Extra copy for the bottom CTA banner (separate CMS key so older `ctaBanner` data keeps working). */
export const ctaBannerDetails = {
    description:
        'Not sure which course or university is right for you? Book a free, no-obligation session with one of our multilingual advisers — we will review your goals, explain your options and help you plan every step of your application.',
    phoneLabel: 'Speak to an adviser',
    feature: { src: '/images/shared/cta-feature.webp', alt: 'Smiling students in a university lecture hall' }
};
