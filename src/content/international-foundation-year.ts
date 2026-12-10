import type { ImageAsset, LinkAction } from '@/types';

/**
 * NCUK International Foundation Year page. There is no design-export content for this page, so every string is
 * taken verbatim from the live page (https://londonlanguageclub.co.uk/international-foundation-year/).
 */

const IMAGES = '/images/international-foundation-year';
const ICONS = `${IMAGES}/icons`;

/** Both "Apply now" buttons open our application page (live: /international-foundation-year-application/). */
const APPLY_HREF = '/international-foundation-year-application';

export interface IfyIconText {
    iconSrc: string;
    title?: string;
    text: string;
}

export interface IfyStat {
    iconSrc: string;
    value: string;
    label: string;
}

export interface IfyModule {
    label: string;
    title: string;
    description?: string;
}

export interface IfyRequirementGroup {
    title: string;
    items: readonly string[];
}

export interface IfyStep {
    imageSrc: string;
    text: string;
}

export interface IfyFact {
    iconSrc: string;
    label: string;
    value: string;
    note?: string;
}

export const ifyMetadata = {
    title: 'International Foundation Year',
    description:
        'Study the NCUK International Foundation Year at Veritas Pathways in London, delivered in partnership with NCUK – University Pathways, and progress to 9,000+ degree courses at 100+ NCUK University Partners worldwide.'
} as const;

export const ifyHero = {
    eyebrow: 'Delivered in partnership with NCUK – University Pathways',
    title: 'International Foundation Year',
    text: 'Accelerate your journey to an undergraduate degree at universities worldwide!',
    cta: { label: 'Apply now', href: APPLY_HREF } satisfies LinkAction,
    image: {
        src: `${IMAGES}/hero.webp`,
        alt: 'International students studying together in a classroom'
    } satisfies ImageAsset
} as const;

export const ifyStats: readonly IfyStat[] = [
    { iconSrc: `${ICONS}/stat-partners.svg`, value: '100+', label: 'NCUK University Partners worldwide' },
    { iconSrc: `${ICONS}/stat-courses.svg`, value: '9,000+', label: 'Degree courses at NCUK University Partners' },
    { iconSrc: `${ICONS}/layer-group.svg`, value: '12', label: 'Subject modules available' },
    { iconSrc: `${ICONS}/clock.svg`, value: '6 months', label: 'Full-time' }
];

export const ifyOverview = {
    eyebrow: 'Programme overview',
    title: 'What is the International Foundation Year?',
    paragraphs: [
        'The International Foundation Year is a pre-university foundation programme, designed with NCUK University Partners, that effectively prepares you for first-year university entry. By studying the International Foundation Year at Veritas Pathways, you will develop your subject knowledge, study skills and English language competency, allowing you to choose from thousands of degree courses across 100+ leading universities in the UK, Australia, New Zealand, the USA, Canada and more.',
        'This document gives you an overview of what to expect from the International Foundation Year, including the aims of the programme, the modules offered, course structures, assessment methods and more. Click the button below to view it.'
    ],
    video: {
        youtubeId: '79cuxaeyIg8',
        title: 'Study the NCUK International Foundation Year and progress to leading universities worldwide!'
    },
    features: [
        {
            iconSrc: `${ICONS}/globe.svg`,
            title: 'Tailored for international students',
            text: 'Tailored specifically for international students, the International Foundation Year offers a transformative educational experience.'
        },
        {
            iconSrc: `${ICONS}/language.svg`,
            title: 'Confidence to thrive',
            text: 'It is designed to give you the confidence to thrive at an international university, with a solid foundation in English language proficiency and the academic study skills that are essential for success in higher education.'
        },
        {
            iconSrc: `${ICONS}/chalkboard-teacher.svg`,
            title: 'Expert teaching',
            text: 'Delivered by Veritas Pathways in London in partnership with NCUK, the programme gives you expert teaching, small classes and personal support as you start your journey to university.'
        },
        {
            iconSrc: `${ICONS}/graduation-cap.svg`,
            title: 'A stepping stone',
            text: 'The International Foundation Year is structured not only to support your immediate success, but also to act as a stepping stone to a smooth transition into the first year of an undergraduate degree.'
        },
        {
            iconSrc: `${ICONS}/certificate.svg`,
            title: 'Independently benchmarked',
            text: 'Ecctis has independently benchmarked the NCUK International Foundation Year as comparable to the following secondary education qualifications: GCE A Level (United Kingdom), Hong Kong Diploma of Secondary Education (HKDSE), Advanced Placement (United States), Senior Secondary School Certificate of Education (Australia) and Alberta High School Diploma (Canada).'
        }
    ] satisfies IfyIconText[]
} as const;

export const ifyBenefits = {
    eyebrow: 'NCUK International Foundation Year',
    title: 'Key benefits',
    description: '*Subject to meeting the entry requirements of the receiving university.',
    items: [
        { iconSrc: `${ICONS}/award.svg`, text: 'Guaranteed* entry to one of 100+ NCUK University Partners worldwide.' },
        {
            iconSrc: `${ICONS}/hands-helping.svg`,
            text: 'Get support throughout the entire university application process.'
        },
        {
            iconSrc: `${ICONS}/globe.svg`,
            text: 'Choose from thousands of degree courses at universities in the UK, Australia, New Zealand, the USA, Canada and more.'
        },
        {
            iconSrc: `${ICONS}/language.svg`,
            text: 'Benefit from our English for Academic Purposes module, which improves your reading, writing, speaking and listening skills and is accepted by universities in place of IELTS.'
        },
        {
            iconSrc: `${ICONS}/book-open.svg`,
            text: 'Study modules that allow you to progress to your preferred degree subject.'
        },
        {
            iconSrc: `${ICONS}/chalkboard-teacher.svg`,
            text: 'Learn from highly qualified teachers in small classes, so you get the support you need.'
        },
        {
            iconSrc: `${ICONS}/clock.svg`,
            text: 'Complete the International Foundation Year in just 6 months.'
        },
        {
            iconSrc: `${ICONS}/map-marker.svg`,
            text: 'Study in London at Veritas Pathways, with personal support from our academic and admissions teams.'
        }
    ] satisfies IfyIconText[],
    highlight: {
        iconSrc: `${ICONS}/star.svg`,
        title: '98%',
        text: 'of International Foundation Year students successfully complete their university degree. Source: NCUK'
    } satisfies IfyIconText
} as const;

export const ifySubjectRoutes = {
    eyebrow: 'Subject routes',
    title: 'Choose your subject route',
    description:
        'With the International Foundation Year, you will study three academic subject modules in addition to an English for Academic Purposes module. With 12 subject modules available, there are many combinations to choose from, which shape the degree courses and university progression options available to you, so you can get started on the path that’s right for you. Available modules include Art & Design, Biology, Business Studies, Chemistry, Computer Science, Economics, Further Maths, Global Studies, Integrated Maths, Physics, Sociology and Technical Maths.',
    coreModules: [
        {
            label: 'Module',
            title: 'English for Academic Purposes',
            description:
                'Improves your reading, writing, speaking and listening skills and is accepted by universities in place of IELTS.'
        },
        {
            label: 'Module',
            title: 'Skills for Success',
            description:
                'A fully online module designed to build essential academic and transferable skills in preparation for university study.'
        }
    ] satisfies IfyModule[],
    subjectModules: [
        { label: 'Subject module 01', title: 'Art & Design' },
        { label: 'Subject module 02', title: 'Biology' },
        { label: 'Subject module 03', title: 'Business Studies' },
        { label: 'Subject module 04', title: 'Chemistry' },
        { label: 'Subject module 05', title: 'Computer Science' },
        { label: 'Subject module 06', title: 'Economics' },
        { label: 'Subject module 07', title: 'Further Maths' },
        { label: 'Subject module 08', title: 'Global Studies' },
        { label: 'Subject module 09', title: 'Integrated Maths' },
        { label: 'Subject module 10', title: 'Physics' },
        { label: 'Subject module 11', title: 'Sociology' },
        { label: 'Subject module 12', title: 'Technical Maths' }
    ] satisfies IfyModule[]
} as const;

export const ifyProgression = {
    eyebrow: 'NCUK University Partners',
    title: 'University progression',
    description:
        'International Foundation Year students have the option of progressing to one of 9,000+ degree courses at NCUK University Partners in the UK, Australia, New Zealand, the USA, Canada and more!',
    universities: [
        'The University of Alabama at Birmingham',
        'University of Alberta',
        'Aston University',
        'The University of Auckland',
        'Auckland University of Technology (AUT)',
        'University of Birmingham',
        'University of Birmingham Dubai',
        'University of Bradford',
        'University of Bristol',
        'Brock University',
        'Brunel University of London',
        'University of Canterbury',
        'Cardiff University',
        'University for the Creative Arts',
        'De Montfort University',
        'Drew University',
        'University of Dundee',
        'Durham University',
        'University of Essex',
        'University of Exeter',
        'Falmouth University',
        'George Mason University',
        'University of Glasgow',
        'Harper Adams University',
        'Heriot-Watt University',
        'University of Huddersfield',
        'Illinois State University',
        'International College of Liberal Arts at Yamanashi Gakuin University',
        'Keele University',
        'University of Kent',
        'Kingston University London',
        'University of Lancashire',
        'Lancaster University',
        'The University of Law',
        'University of Leeds',
        'Leeds Beckett University',
        'University of Leicester',
        'Lincoln University',
        'University of Liverpool',
        'Liverpool Hope University',
        'Liverpool John Moores University',
        'The University of Manchester',
        'Manchester Metropolitan University',
        'Massey University',
        'NABA – Nuova Accademia Di Belle Arti',
        'Newcastle University',
        'Newcastle University Medicine Malaysia',
        'The University of Newcastle, Australia',
        'Northumbria University, Newcastle',
        'UNSW Sydney',
        'Oregon State University',
        'University of Otago',
        'University of Ottawa',
        'Oxford Brookes University',
        'University of Portsmouth',
        'Queen Mary University of London',
        'Queen Mary University of London, Malta Campus',
        'Queen’s University Belfast',
        'Queensland University of Technology (QUT)',
        'University of Reading',
        'University of Reading Malaysia',
        'University of Regina',
        'RMIT University',
        'Robert Gordon University',
        'University of Salford',
        'University of Sheffield',
        'Sheffield Hallam University',
        'University of Southampton Malaysia',
        'State University of New York (SUNY) at Oswego',
        'St. George’s University, Grenada',
        'Suffolk University',
        'University of Sussex',
        'Swansea University',
        'Swinburne University of Technology',
        'Toronto Metropolitan University',
        'Victoria University of Wellington',
        'University of Waikato',
        'University of the West of England – UWE Bristol',
        'The University of Western Australia',
        'University of Westminster',
        'University of York'
    ],
    disclaimer: {
        label: 'Conditional disclaimer:',
        text: 'Progression to partner universities is subject to students meeting the academic, English language, attendance and non-academic entry requirements of each receiving institution.'
    }
} as const;

export const ifyRequirements = {
    eyebrow: 'International Foundation Year',
    title: 'Entry requirements',
    description:
        'To be accepted onto the International Foundation Year, you must meet the minimum entry criteria shown below.',
    arrowIconSrc: `${ICONS}/arrow-right.svg`,
    groups: [
        {
            title: 'Academic requirements',
            items: [
                'Completion of local high school',
                'Completion of IGCSE, O Level or GCSE qualifications with 4 subjects at grade 4 or above (normally including English and Maths)',
                'NB: As the programme is taught in the UK, you will need to complete a UKVI IELTS test for visa purposes.'
            ]
        },
        {
            title: 'English language requirements',
            items: [
                'You must be able to show English language ability at IELTS 5.0 level or equivalent before you start.'
            ]
        },
        {
            title: 'Don’t meet the English language requirements?',
            items: [
                'If you haven’t yet met the English language requirements for the International Foundation Year, you can improve your skills with our English Language Programmes.'
            ]
        }
    ] satisfies IfyRequirementGroup[]
} as const;

export const ifyJourney = {
    eyebrow: 'Start your journey',
    title: 'Get to where you want to be',
    description: 'Start your journey to a world-class university and study the International Foundation Year today.',
    steps: [
        { imageSrc: `${IMAGES}/step-1.png`, text: 'Join the International Foundation Year at Veritas Pathways' },
        {
            imageSrc: `${IMAGES}/step-2.png`,
            text: 'Improve your academic and English language skills by completing the International Foundation Year'
        },
        { imageSrc: `${IMAGES}/step-3.png`, text: 'Get a place at a leading university' },
        {
            imageSrc: `${IMAGES}/step-4.png`,
            text: 'Graduate with an internationally recognised degree, ready to succeed in your career'
        }
    ] satisfies IfyStep[],
    cta: { label: 'Apply Now', href: APPLY_HREF } satisfies LinkAction
} as const;

export const ifyStudyLocation = {
    eyebrow: 'Veritas Pathways',
    title: 'Where can you study?',
    description:
        'You study the International Foundation Year at Veritas Pathways, an independent education institute in London. Our supportive learning environment, experienced teachers and small classes give you everything you need to excel in your academic journey and progress to a leading university.',
    image: {
        src: `${IMAGES}/where-can-you-study.webp`,
        alt: 'Graduate in a gown holding a diploma in front of a university building'
    } satisfies ImageAsset,
    facts: [
        { iconSrc: `${ICONS}/location-white.svg`, label: 'Where', value: 'Veritas Pathways' },
        { iconSrc: `${ICONS}/clock-white.svg`, label: 'Duration', value: '6 months full-time' },
        { iconSrc: `${ICONS}/calendar-white.svg`, label: 'Start date', value: 'January' },
        {
            iconSrc: `${ICONS}/pound-white.svg`,
            label: 'Tuition fee',
            value: '£18,000',
            note: 'No hidden charges • all inclusive'
        }
    ] satisfies IfyFact[]
} as const;

export const ifyAlumni = {
    title: 'NCUK International Foundation Year alumni!',
    description:
        'NCUK has supported thousands of students in their journey to study abroad with the International Foundation Year. These include students such as Victoria, who progressed to the UK to study Music Production at Leeds Beckett University!',
    phoneIconSrc: `${ICONS}/phone-white.svg`,
    cta: { label: 'Call +44 207 183 6569', href: 'tel:+442071836569' } satisfies LinkAction
} as const;

/** Official websites for the NCUK partner list (keyed by the names in `ifyProgression.universities`). */
export const ifyUniversityLinks: Readonly<Record<string, string>> = {
    'The University of Alabama at Birmingham': 'https://www.uab.edu',
    'University of Alberta': 'https://www.ualberta.ca',
    'Aston University': 'https://www.aston.ac.uk',
    'The University of Auckland': 'https://www.auckland.ac.nz',
    'Auckland University of Technology (AUT)': 'https://www.aut.ac.nz',
    'University of Birmingham': 'https://www.birmingham.ac.uk',
    'University of Birmingham Dubai': 'https://www.birmingham.ac.uk/dubai',
    'University of Bradford': 'https://www.bradford.ac.uk',
    'University of Bristol': 'https://www.bristol.ac.uk',
    'Brock University': 'https://brocku.ca',
    'Brunel University of London': 'https://www.brunel.ac.uk',
    'University of Canterbury': 'https://www.canterbury.ac.nz',
    'Cardiff University': 'https://www.cardiff.ac.uk',
    'University for the Creative Arts': 'https://www.uca.ac.uk',
    'De Montfort University': 'https://www.dmu.ac.uk',
    'Drew University': 'https://drew.edu',
    'University of Dundee': 'https://www.dundee.ac.uk',
    'Durham University': 'https://www.durham.ac.uk',
    'University of Essex': 'https://www.essex.ac.uk',
    'University of Exeter': 'https://www.exeter.ac.uk',
    'Falmouth University': 'https://www.falmouth.ac.uk',
    'George Mason University': 'https://www.gmu.edu',
    'University of Glasgow': 'https://www.gla.ac.uk',
    'Harper Adams University': 'https://www.harper-adams.ac.uk',
    'Heriot-Watt University': 'https://www.hw.ac.uk',
    'University of Huddersfield': 'https://www.hud.ac.uk',
    'Illinois State University': 'https://illinoisstate.edu',
    'International College of Liberal Arts at Yamanashi Gakuin University': 'https://www.icla.jp',
    'Keele University': 'https://www.keele.ac.uk',
    'University of Kent': 'https://www.kent.ac.uk',
    'Kingston University London': 'https://www.kingston.ac.uk',
    'University of Lancashire': 'https://www.uclan.ac.uk',
    'Lancaster University': 'https://www.lancaster.ac.uk',
    'The University of Law': 'https://www.law.ac.uk',
    'University of Leeds': 'https://www.leeds.ac.uk',
    'Leeds Beckett University': 'https://www.leedsbeckett.ac.uk',
    'University of Leicester': 'https://le.ac.uk',
    'Lincoln University': 'https://www.lincoln.ac.nz',
    'University of Liverpool': 'https://www.liverpool.ac.uk',
    'Liverpool Hope University': 'https://www.hope.ac.uk',
    'Liverpool John Moores University': 'https://www.ljmu.ac.uk',
    'The University of Manchester': 'https://www.manchester.ac.uk',
    'Manchester Metropolitan University': 'https://www.mmu.ac.uk',
    'Massey University': 'https://www.massey.ac.nz',
    'NABA – Nuova Accademia Di Belle Arti': 'https://www.naba.it',
    'Newcastle University': 'https://www.ncl.ac.uk',
    'Newcastle University Medicine Malaysia': 'https://www.ncl.ac.uk/numed',
    'The University of Newcastle, Australia': 'https://www.newcastle.edu.au',
    'Northumbria University, Newcastle': 'https://www.northumbria.ac.uk',
    'UNSW Sydney': 'https://www.unsw.edu.au',
    'Oregon State University': 'https://oregonstate.edu',
    'University of Otago': 'https://www.otago.ac.nz',
    'University of Ottawa': 'https://www.uottawa.ca',
    'Oxford Brookes University': 'https://www.brookes.ac.uk',
    'University of Portsmouth': 'https://www.port.ac.uk',
    'Queen Mary University of London': 'https://www.qmul.ac.uk',
    'Queen Mary University of London, Malta Campus': 'https://www.qmul.ac.uk/malta',
    'Queen’s University Belfast': 'https://www.qub.ac.uk',
    'Queensland University of Technology (QUT)': 'https://www.qut.edu.au',
    'University of Reading': 'https://www.reading.ac.uk',
    'University of Reading Malaysia': 'https://www.reading.edu.my',
    'University of Regina': 'https://www.uregina.ca',
    'RMIT University': 'https://www.rmit.edu.au',
    'Robert Gordon University': 'https://www.rgu.ac.uk',
    'University of Salford': 'https://www.salford.ac.uk',
    'University of Sheffield': 'https://www.sheffield.ac.uk',
    'Sheffield Hallam University': 'https://www.shu.ac.uk',
    'University of Southampton Malaysia': 'https://www.southampton.ac.uk/my',
    'State University of New York (SUNY) at Oswego': 'https://www.oswego.edu',
    'St. George’s University, Grenada': 'https://www.sgu.edu',
    'Suffolk University': 'https://www.suffolk.edu',
    'University of Sussex': 'https://www.sussex.ac.uk',
    'Swansea University': 'https://www.swansea.ac.uk',
    'Swinburne University of Technology': 'https://www.swinburne.edu.au',
    'Toronto Metropolitan University': 'https://www.torontomu.ca',
    'Victoria University of Wellington': 'https://www.wgtn.ac.nz',
    'University of Waikato': 'https://www.waikato.ac.nz',
    'University of the West of England – UWE Bristol': 'https://www.uwe.ac.uk',
    'The University of Western Australia': 'https://www.uwa.edu.au',
    'University of Westminster': 'https://www.westminster.ac.uk',
    'University of York': 'https://www.york.ac.uk'
};
