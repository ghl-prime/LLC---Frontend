import type { ImageAsset } from '@/types';

export const contactMetadata = {
    title: 'Contact Us',
    description:
        'Contact London Language Club for free UK university guidance. Call +442071836569, email info@londonlanguageclub.co.uk or send us a message online.'
} as const;

export const contactHero = {
    title: 'Contact Us',
    image: { src: '/images/contact/hero.webp', alt: 'Students collaborating together' } satisfies ImageAsset
} as const;

/** Glyphs of the live navy contact card (Font Awesome phone-alt, whatsapp-square, envelope, clock, calendar). */
export type ContactCardIcon = 'phone' | 'whatsapp' | 'mail' | 'clock' | 'calendar';

export interface ContactCardLine {
    icon: ContactCardIcon;
    label: string;
    href?: string;
    external?: boolean;
}

export interface ContactCardContent {
    detailsTitle: string;
    details: ReadonlyArray<ContactCardLine>;
    hoursTitle: string;
    hours: ReadonlyArray<ContactCardLine>;
}

export const contactCard: ContactCardContent = {
    detailsTitle: 'Contact Details:',
    details: [
        { icon: 'phone', label: '+442071836569', href: 'tel:+442071836569' },
        { icon: 'whatsapp', label: '+442071836569', href: 'https://wa.me/442071836569', external: true },
        { icon: 'mail', label: 'info@londonlanguageclub.co.uk', href: 'mailto:info@londonlanguageclub.co.uk' }
    ],
    hoursTitle: 'Business Hours',
    hours: [
        { icon: 'clock', label: '10am to 6pm (GMT)' },
        { icon: 'calendar', label: 'Monday to Sunday' }
    ]
};

/** Labels and placeholders verbatim from the live form; validation messages are ours (live has none visible). */
export const contactForm = {
    fields: {
        fullName: { label: 'Full name', placeholder: 'Full name', required: true },
        email: { label: 'Email', placeholder: 'Email address', required: true },
        phone: { label: 'Phone number', placeholder: 'Phone number', required: true },
        subject: { label: 'Subject', placeholder: 'What is it about, Keep it short', required: true },
        note: { label: 'Add a note', placeholder: 'Add a note....', required: false }
    },
    terms: 'Agree to terms and conditions',
    submit: 'Submit',
    messages: {
        required: 'This field is required.',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid phone number.',
        terms: 'Please agree to the terms and conditions.',
        success:
            'Thank you — your email app has opened with your message ready to send to info@londonlanguageclub.co.uk.'
    }
} as const;
