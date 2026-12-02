import type { ImageAsset } from '@/types';

/**
 * NCUK International Foundation Year — application page. Copy, field labels and dropdown options are taken verbatim
 * from the live page and its embedded form
 * (https://londonlanguageclub.co.uk/international-foundation-year-application/).
 */

export const ifyApplicationMetadata = {
    title: 'International Foundation Year Application',
    description:
        'Apply for the NCUK International Foundation Year with London Language Club. Complete the application form and our Admissions Team will contact you after reviewing your application.'
} as const;

export const ifyApplicationHero = {
    eyebrow: 'London Language Club',
    title: 'Start Your Application Journey',
    subtitle: 'International Foundation Year',
    image: {
        src: '/images/international-foundation-year/hero.webp',
        alt: 'Students in a lecture, International Foundation Year'
    } satisfies ImageAsset
} as const;

export const ifyApplicationIntro = {
    title: 'Application Form',
    text: 'Please complete all sections of this application form. Fields marked with (*) are mandatory. Our Admissions Team will contact you after reviewing your application.'
} as const;

/** Form key used by the backend's generic `POST /api/v1/forms` endpoint. */
export const ifyApplicationFormMeta = {
    formKey: 'international-foundation-year-application',
    formName: 'International Foundation Year'
} as const;

export const ifyApplicationForm = {
    fullName: { label: 'Full Name', placeholder: 'Full Name' },
    mobile: { label: 'Mobile Number', placeholder: 'Phone' },
    email: { label: 'Email', placeholder: 'Email' },
    progressTo: {
        label: 'What do you want to progress to?',
        options: ['Medicine (MBBS)', 'Dentistry', 'Not sure yet']
    },
    qualification: {
        label: 'Highest qualification right now?',
        options: [
            'GCSEs only',
            'GCSEs + A levels (not completed)',
            'A levels completed (grades not achieved)',
            'Access to HE / other',
            'Mature learner (no recent qualifications)'
        ]
    },
    intake: { label: 'Intake', options: ['March 2026', 'March 2027'] },
    postcode: { label: 'Postcode', placeholder: 'Postal Code' },
    consent: 'I agree to be contacted by London Language Club by phone, email, and WhatsApp about my enquiry.',
    submit: 'Submit',
    submitting: 'Submitting…',
    selectPlaceholder: 'Select an option',
    messages: {
        required: 'This field is required.',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid mobile number, including the country code.',
        consent: 'Please agree to be contacted so we can process your application.',
        failed: 'Sorry, we could not send your application. Please try again or call us.'
    },
    success: {
        title: 'Thank you!',
        text: 'Your application has been received. Our Admissions Team will contact you after reviewing it.'
    }
} as const;
