import type { IconCard, ImageAsset, LinkAction } from '@/types';

/**
 * Medical Foundation page copy. Text comes from the design export ("content is valid"); section structure, extra
 * design text (logos, step badges) and media come from the live page (/medical-foundation-programme/).
 */

const ICONS = '/images/medical-foundation/icons';

export const medicalMetadata = {
    title: 'Medical Foundation Programme',
    description:
        'Secure your progression into competitive UK medical, dental, and life science degrees. Delivered in partnership with Veritas Pathways, this regulated foundation track bridges the gap between your current qualifications and medical school.'
} as const;

export const medicalHero = {
    eyebrow: 'London Language Club',
    title: 'Medical Foundation Programme',
    text: 'Secure your progression into competitive UK medical, dental, and life science degrees. Delivered in partnership with Veritas Pathways, this regulated foundation track bridges the gap between your current qualifications and medical school.',
    cta: { label: 'Apply Now', href: '/contact' } satisfies LinkAction,
    image: { src: '/images/medical-foundation/hero.webp', alt: 'Medical foundation students' } satisfies ImageAsset
} as const;

export const medicalStats = [
    { iconSrc: `${ICONS}/stat-students.svg`, value: '500+', label: 'Students Enrolled' },
    { iconSrc: `${ICONS}/stat-partners.svg`, value: '10+', label: 'Partner Medical Schools' },
    { iconSrc: `${ICONS}/stat-experience.svg`, value: '8+', label: 'Years of Experience' },
    { iconSrc: `${ICONS}/stat-satisfaction.svg`, value: '98%', label: 'Student Satisfaction' }
] as const;

export const programmeAudience = {
    eyebrow: 'Programme Overview',
    title: 'Who Is This Programme For?',
    description:
        'Designed especially for international students who need a strong academic bridge before entering medical or dental school.',
    items: [
        {
            iconSrc: `${ICONS}/overview-doctors.svg`,
            title: 'Aspiring Doctors & Dentists',
            description:
                'Students aiming for undergraduate entry into Medicine (MBBS/MBChB) or Dentistry (BDS) programmes.'
        },
        {
            iconSrc: `${ICONS}/overview-healthcare.svg`,
            title: 'Healthcare Career Seekers',
            description: 'Aiming for Pharmacy, Nursing, Physiotherapy, or Biomedical Science.'
        },
        {
            iconSrc: `${ICONS}/overview-academic.svg`,
            title: 'Students Needing Academic Prep',
            description: 'Require structured preparation before entering university-level study.'
        },
        {
            iconSrc: `${ICONS}/overview-international.svg`,
            title: 'International Students',
            description: 'Need English language support and application guidance for UK universities.'
        },
        {
            iconSrc: `${ICONS}/overview-support.svg`,
            title: 'Those Wanting Full Application Support',
            description: 'Need guidance on UCAS, personal statements, and interviews.'
        }
    ] satisfies IconCard[],
    image: { src: '/images/medical-foundation/doctors.webp', alt: 'Medical doctors and students' } satisfies ImageAsset
} as const;

export const whyChooseMedical = {
    eyebrow: 'Why Choose LLC',
    title: 'More Than A Foundation Course - A Springboard To Your Medical Career',
    description:
        "London Language Club combines Veritas Pathways' accredited academic programme with our expert admissions support to give you the complete package.",
    items: [
        {
            iconSrc: `${ICONS}/why-pathways.svg`,
            title: 'Recognised Pathways to Medical Degrees',
            description:
                'Our NCFE-accredited programme provides academic eligibility to apply for degree programmes at the University of Buckingham Medical School, UCLan, RCSI, and other leading international institutions.'
        },
        {
            iconSrc: `${ICONS}/why-interview.svg`,
            title: 'Interview Mastery Coaching',
            description:
                'Medical schools require more than grades. Our expert coaches deliver mock interviews and personalised application advice so you walk in fully prepared.'
        },
        {
            iconSrc: `${ICONS}/why-research.svg`,
            title: 'Hands-On, Research-Driven Learning',
            description:
                'Design and complete your own biomedicine projects — experience that mirrors university-level research expectations and strengthens your application.'
        },
        {
            iconSrc: `${ICONS}/why-language.svg`,
            title: 'We Speak Your Language',
            description:
                'Our multilingual team supports students in Bangla, Urdu, Hindi, Arabic, and 15+ other languages, so no question goes unanswered.'
        }
    ] satisfies IconCard[],
    highlight: {
        iconSrc: `${ICONS}/why-guidance.svg`,
        title: 'Free End-To-End Admissions Guidance',
        description:
            'From choosing your programme and preparing documents to securing your visa and confirming accommodation — LLC guides you at every step, completely free of charge.'
    } satisfies IconCard
} as const;

export const coreModules = {
    eyebrow: 'What You Will Study',
    title: 'Core Modules & Subject Areas',
    description:
        'Master the language of medicine. Our curriculum integrates core sciences with English for Scientific Communication, ensuring you can debate complex ethics and present clinical findings with confidence.',
    items: [
        {
            code: 'MODULE 01',
            title: 'Genes, Cells & Life Principles',
            description:
                'Explore cellular biology, genetics, and the fundamental building blocks of biological systems.'
        },
        {
            code: 'MODULE 02',
            title: 'Atoms & Molecules',
            description: 'Foundational inorganic chemistry for medical science.'
        },
        {
            code: 'MODULE 03',
            title: 'Periodicity & Organic Chemistry',
            description: 'Organic chemistry pathways and biochemical reactions.'
        },
        {
            code: 'MODULE 04',
            title: 'Tissues & Systems',
            description: 'Anatomy and human physiology across major organ systems.'
        },
        {
            code: 'MODULE 05',
            title: 'Measurements & Maths For Medics',
            description: 'Biostatistics, dosage calculations, and analytical methods used in clinical research.'
        },
        {
            code: 'MODULE 06',
            title: 'Medicine & Disease',
            description: 'Pathology and the introduction to clinical medicine.'
        },
        {
            code: 'MODULE 07',
            title: 'Clinical & Diagnostic Investigations',
            description: 'Laboratory diagnostics and evidence-based practice.'
        }
    ]
} as const;

export const progressionPathways = {
    eyebrow: 'Progression Pathways',
    title: 'Where Can You Progress After Completing?',
    description:
        'Successfully completing this programme can lead to entry into a wide range of healthcare degrees, subject to meeting academic criteria set by the receiving institution.',
    items: [
        {
            iconSrc: `${ICONS}/path-medicine.svg`,
            title: 'Medicine (MBBS)',
            description: 'Full medical degree at UK & international schools'
        },
        {
            iconSrc: `${ICONS}/path-dentistry.svg`,
            title: 'Dentistry (BDS)',
            description: 'Dental degree programmes worldwide'
        },
        {
            iconSrc: `${ICONS}/path-pharmacy.svg`,
            title: 'Pharmacy',
            description: 'MPharm programmes at accredited schools'
        },
        {
            iconSrc: `${ICONS}/path-physiotherapy.svg`,
            title: 'Physiotherapy',
            description: 'BSc (Hons) Physiotherapy'
        },
        {
            iconSrc: `${ICONS}/path-nursing.svg`,
            title: 'Nursing',
            description: 'Adult, Mental Health & General Nursing degrees'
        },
        {
            iconSrc: `${ICONS}/path-biomedical.svg`,
            title: 'Biomedical Science',
            description: 'BSc Biomedical Science and research tracks'
        }
    ] satisfies IconCard[]
} as const;

const PARTNERS = '/images/medical-foundation/partners';

export const partnerSchools = {
    eyebrow: 'Progression Universities',
    title: 'Partner Medical Schools & Universities',
    description:
        'Your foundation qualification is recognised by a growing network of prestigious institutions. Not all programmes are available at all schools — contact us for details.',
    /** Partner logos from the live page, in live order (intrinsic sizes for next/image). */
    logos: [
        { src: `${PARTNERS}/uclan.jpg`, alt: 'University of Central Lancashire (UCLan)', width: 256, height: 100 },
        {
            src: `${PARTNERS}/buckingham.jpg`,
            alt: 'The University of Buckingham Medical School',
            width: 218,
            height: 98
        },
        {
            src: `${PARTNERS}/rcsi.jpg`,
            alt: 'RCSI University of Medicine and Health Sciences',
            width: 218,
            height: 100
        },
        { src: `${PARTNERS}/rcsi-ucd-malaysia.jpg`, alt: 'RCSI & UCD Malaysia Campus', width: 218, height: 98 },
        { src: `${PARTNERS}/st-georges.jpg`, alt: "St. George's University", width: 218, height: 100 },
        {
            src: `${PARTNERS}/european-university-cyprus.jpg`,
            alt: 'European University Cyprus',
            width: 218,
            height: 100
        },
        {
            src: `${PARTNERS}/nicosia.jpg`,
            alt: 'University of Nicosia Medical School',
            width: 218,
            height: 100
        },
        {
            src: `${PARTNERS}/sarajevo-school.jpg`,
            alt: 'Sarajevo School of Science and Technology',
            width: 218,
            height: 100
        },
        { src: `${PARTNERS}/mua.jpg`, alt: 'Medical University of the Americas', width: 218, height: 100 },
        { src: `${PARTNERS}/sunderland.webp`, alt: 'University of Sunderland', width: 250, height: 117 },
        { src: `${PARTNERS}/idea-college.webp`, alt: 'IDEA College', width: 256, height: 121 }
    ] satisfies Array<ImageAsset & { width: number; height: number }>
} as const;

export const entryRequirements = {
    eyebrow: 'Entry Requirements',
    title: 'Do You Meet The Requirements?',
    description:
        "This programme welcomes international applicants from a wide range of educational backgrounds. Here's what you need:",
    groups: [
        {
            title: 'Academic Qualifications',
            items: [
                'Completed secondary education with strong academic results',
                'Subject-specific background may be required depending on programme',
                'Recognised national and international qualifications accepted'
            ]
        },
        {
            title: 'English Language',
            items: [
                'Minimum IELTS 5.5 overall (or equivalent)',
                'TOEFL accepted',
                'PTE Academic accepted',
                'Pre-sessional English courses available if below requirement'
            ]
        },
        {
            title: 'International Students',
            items: [
                'Country-specific qualifications accepted',
                'Certified translations required if documents are not in English',
                'Pre-sessional English support available',
                'Visa and documentation guidance provided by LLC'
            ]
        }
    ],
    bulletIcon: `${ICONS}/arrow-right.svg`
} as const;

export const applicationJourney = {
    eyebrow: 'How to Apply',
    title: 'Your Step-By-Step Application Journey',
    description: "LLC guides you through every stage, from first enquiry to arriving in the UK. Here's what to expect.",
    steps: [
        {
            badge: '/images/medical-foundation/steps/1.webp',
            title: 'Complete Application',
            description: 'Fill in the online form with your basic academic and personal details.'
        },
        {
            badge: '/images/medical-foundation/steps/2.webp',
            title: 'Pre-Assessment',
            description: 'Attend a short interview or academic screening to assess suitability.'
        },
        {
            badge: '/images/medical-foundation/steps/3.webp',
            title: 'Submit Qualifications',
            description: 'Provide transcripts, certificates, and English test scores.'
        },
        {
            badge: '/images/medical-foundation/steps/4.webp',
            title: 'Get Offer Letter',
            description: 'Receive a conditional or unconditional offer from Veritas Pathways.'
        },
        {
            badge: '/images/medical-foundation/steps/5.webp',
            title: 'Pay Deposit & Confirm',
            description: 'Secure your place, apply for your visa, and confirm accommodation & arrival.'
        }
    ],
    cta: { label: 'Start My Application - Free', href: '/contact' } satisfies LinkAction
} as const;

export const programmeFacts = {
    image: { src: '/images/medical-foundation/location.webp', alt: '' } satisfies ImageAsset,
    items: [
        { iconSrc: `${ICONS}/fact-location.svg`, label: 'Location', value: 'London / Partner Campuses' },
        { iconSrc: `${ICONS}/fact-duration.svg`, label: 'Duration', value: '24 Weeks / 12 Months' },
        { iconSrc: `${ICONS}/fact-mode.svg`, label: 'Study Mode', value: 'Full-time On Campus' }
    ]
} as const;

export const studentExperience = {
    eyebrow: 'Student Experience',
    title: "You're Supported Every Step Of The Way",
    description:
        'From academic mentoring to London orientation tours — we make your transition to UK university life as smooth as possible.',
    checkIcon: `${ICONS}/check.svg`,
    columns: [
        {
            title: 'Academic Support Throughout the Programme',
            items: [
                'Academic mentoring from subject specialists',
                'Study skills workshops and coaching',
                'Assignment guidance and feedback',
                'Progression and career planning sessions',
                'One-to-one counselling with LLC advisors'
            ]
        },
        {
            title: 'Orientation & Life in London',
            items: [
                'London orientation tour for new students',
                'University campus visits',
                'Academic preparation induction sessions',
                'Student readiness starter pack',
                'Airport pickup assistance (on request)'
            ]
        }
    ]
} as const;

export const medicalReadyCta = {
    title: 'Ready To Start Your Medical Journey?',
    text: "Book a free consultation with the London Language Club team. We'll assess your background and map out the fastest route to your medical school goal.",
    primary: { label: 'Book Free Consultation', href: '/contact' } satisfies LinkAction,
    phone: { label: 'Call +44 207 183 6569', href: 'tel:+442071836569' } satisfies LinkAction
} as const;
