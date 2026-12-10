import type { ImageAsset, LinkAction } from '@/types';

export const galleryMetadata = {
    title: 'Gallery',
    description:
        'Photos from LLC enrolment days, campus visits, workshops and events with our students at partner colleges and universities.'
} as const;

export type GalleryCategory = 'enrolment' | 'campus' | 'events';

export interface GalleryPhoto extends ImageAsset {
    caption: string;
    category: GalleryCategory;
}

const photo = (n: number, category: GalleryCategory, caption: string, alt: string): GalleryPhoto => ({
    src: `/images/home/life-${n}.jpg`,
    alt,
    caption,
    category
});

/** Gallery page copy and photos (CMS key `galleryPage`). */
export const galleryPage = {
    eyebrow: 'Gallery',
    title: 'Life at LLC in pictures',
    description:
        'Enrolment days, campus visits and workshops. These are our students and advisers at the colleges and universities they chose with us.',
    filters: [
        { value: 'all', label: 'All photos' },
        { value: 'enrolment', label: 'Enrolment days' },
        { value: 'campus', label: 'On campus' },
        { value: 'events', label: 'Workshops and events' }
    ],
    photos: [
        photo(4, 'campus', 'Outside a partner university', 'LLC students together outside a partner university'),
        photo(8, 'enrolment', 'Ready for day one', 'LLC student on enrolment day'),
        photo(3, 'events', 'Application workshop', 'Students at an LLC workshop'),
        photo(15, 'enrolment', 'New student IDs', 'LLC students holding their new student IDs'),
        photo(
            1,
            'campus',
            'University of Sunderland in London',
            'LLC adviser at the University of Sunderland in London'
        ),
        photo(11, 'enrolment', 'New student card', 'LLC student with his student ID'),
        photo(17, 'events', 'Arden University welcome', 'LLC students at an Arden University welcome event'),
        photo(10, 'enrolment', 'Student ID in hand', 'LLC student with her student ID'),
        photo(13, 'campus', 'Arden University campus', 'LLC student outside the Arden University campus'),
        photo(9, 'events', 'In the classroom', 'A classroom session at a partner college'),
        photo(2, 'enrolment', 'Enrolment day', 'LLC students at enrolment'),
        photo(12, 'campus', 'First week on campus', 'LLC student at a partner university campus'),
        photo(6, 'events', 'Session set-up', 'A meeting room set up for an LLC session'),
        photo(16, 'enrolment', 'Student ID card', 'LLC student with his student ID card'),
        photo(14, 'enrolment', 'Welcome to college', 'LLC student with her new college ID'),
        photo(5, 'campus', 'Friends from day one', 'LLC students together at a partner college'),
        photo(7, 'campus', 'Exploring the building', 'LLC student exploring a partner campus')
    ] satisfies GalleryPhoto[],
    cta: {
        title: 'Want to be in the next photo?',
        text: 'Talk to an adviser about courses starting soon. Our advice is free.',
        primary: { label: 'Book free advice', href: '/contact' } satisfies LinkAction,
        secondary: { label: 'Browse courses', href: '/courses' } satisfies LinkAction
    }
};
