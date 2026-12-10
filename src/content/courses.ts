import type { Course, CourseTab, ImageAsset } from '@/types';

/**
 * Single source of truth for every course on the site.
 *
 * Sources:
 * - `title`, `image`, `description`, `duration` for the 6 featured courses → Home "Courses Grid" cards (verbatim).
 * - `directoryTitle` + `directoryOrder` → the 30-item list on the Courses page (verbatim, same order).
 * - `category` → grouped under the Home "Study Flexibly" subject names (plus Hospitality, Law, Construction and
 *   Foundation, which the export lists courses for but has no subject chip for).
 * - `highlights` / `curriculum` → NOT present anywhere in the export. Left empty rather than invented.
 * - `tabs` → detail-page tabs imported verbatim from the live course pages (`liveCourseTabs` below, keyed by OUR
 *   slug; live slugs differ for a few courses, e.g. `hnd-construction-management` ←
 *   `/course/hnd-in-construction-management-for-england-construction-design-and-build-technician/`).
 */
const courseList: ReadonlyArray<Course> = [
    {
        slug: 'ba-hons-business-management-and-entrepreneurship',
        title: 'BA (Hons) Business Management and Entrepreneurship',
        category: 'Business & Management',
        highlights: [],
        curriculum: [],
        directoryOrder: 1
    },
    {
        slug: 'ba-hons-fashion',
        title: 'BA (Hons) Fashion',
        category: 'Fashion & Creative Arts',
        highlights: [],
        curriculum: [],
        directoryOrder: 2
    },
    {
        slug: 'ba-hons-fashion-management-and-marketing',
        title: 'BA (Hons) Fashion Management & Marketing',
        category: 'Fashion & Creative Arts',
        highlights: [],
        curriculum: [],
        directoryOrder: 3
    },
    {
        slug: 'ba-hons-graphic-design',
        title: 'BA (Hons) Graphic Design',
        category: 'Fashion & Creative Arts',
        image: { src: '/images/courses/ba-hons-graphic-design.webp', alt: 'BA Hons Graphic Design' },
        description:
            'This course is designed to develop students’ creativity, technical skills, and conceptual understanding in graphic design. It covers essential design principles, visual communication, digital media, typography, branding, and user experience. Students engage in hands-on projects, portfolio development, and collaborative work, learning to solve real-world design challenges across print, digital, and motion graphics. The curriculum encourages innovation and critical thinking, preparing graduates for dynamic careers in advertising, marketing, publishing, and digital industries.',
        duration: '3 Years (Full-time) or 4 Years with Foundation',
        highlights: [],
        curriculum: [],
        directoryOrder: 4
    },
    {
        slug: 'ba-hons-hospitality-management-and-leadership',
        title: 'BA (Hons) Hospitality Management and Leadership',
        category: 'Hospitality & Tourism',
        highlights: [],
        curriculum: [],
        directoryOrder: 5
    },
    {
        slug: 'ba-hons-computer-games-art',
        title: 'BA (Hons) Computer Games Art',
        category: 'Fashion & Creative Arts',
        highlights: [],
        curriculum: [],
        directoryOrder: 6
    },
    {
        slug: 'ba-hons-computer-games-design',
        title: 'BA (Hons) Computer Games Design',
        category: 'Computing & Technology',
        highlights: [],
        curriculum: [],
        directoryOrder: 7
    },
    {
        slug: 'foundation-degree-hospitality-and-event-management-fda',
        title: 'Foundation Degree Hospitality and Event Management (FdA)',
        category: 'Hospitality & Tourism',
        image: {
            src: '/images/courses/foundation-degree-hospitality-and-event-management-fda.webp',
            alt: 'Foundation Degree Hospitality and Event Management'
        },
        description:
            'This two-year foundation degree integrates creative thinking with practical business skills, tailored for the global hospitality and events sector. You’ll begin with a supportive two-week “My Toolkit for Success” programme that builds your academic confidence and professional development. The curriculum emphasises project-based learning, industry engagement, and critical reflection—enabling you to apply theory to real-world contexts while honing your employability skills.',
        duration: '2 years (Full-time)',
        highlights: [],
        curriculum: [],
        directoryOrder: 8
    },
    {
        slug: 'foundation-degree-applied-business-management-fda',
        title: 'Foundation Degree Applied Business Management (FdA)',
        category: 'Business & Management',
        highlights: [],
        curriculum: [],
        directoryOrder: 9
    },
    {
        slug: 'foundation-courses',
        title: 'Foundation Courses',
        category: 'Foundation & Pathways',
        highlights: [],
        curriculum: [],
        directoryOrder: 10
    },
    {
        slug: 'ba-hons-commercial-music',
        title: 'BA (Hons) Commercial Music',
        category: 'Music and Performing Arts',
        highlights: [],
        curriculum: [],
        directoryOrder: 11
    },
    {
        slug: 'bmus-hons-music-production-and-sound-engineering',
        title: 'BMUS (Hons) Music Production & Sound Engineering',
        category: 'Music and Performing Arts',
        highlights: [],
        curriculum: [],
        directoryOrder: 12
    },
    {
        slug: 'bsc-hons-business-and-financial-management',
        title: 'BSc (Hons) Business and Financial Management',
        category: 'Business & Management',
        highlights: [],
        curriculum: [],
        directoryOrder: 13
    },
    {
        slug: 'bsc-hons-international-hospitality-and-tourism-management',
        title: 'BSc (Hons) International Hospitality and Tourism Management',
        category: 'Hospitality & Tourism',
        highlights: [],
        curriculum: [],
        directoryOrder: 14
    },
    {
        slug: 'bsc-hons-digital-marketing-and-management',
        title: 'BSc (Hons) Digital Marketing and Management',
        category: 'Business & Management',
        image: {
            src: '/images/courses/bsc-hons-digital-marketing-and-management.webp',
            alt: 'BSc Hons Digital Marketing and Management'
        },
        description:
            'This programme is made for students who want to build a solid foundation in digital marketing before progressing to honours level. It begins with a foundation year covering business fundamentals and academic skills, then moves into core digital marketing topics. You’ll learn the tools and techniques that businesses need today—social media strategy, SEO, brand and content development, UX/CX design, analytics and campaign planning.',
        duration: '4 years (including foundation year)',
        highlights: [],
        curriculum: [],
        directoryOrder: 15
    },
    {
        slug: 'bsc-hons-accounting-and-finance',
        title: 'BSc (Hons) Accounting and Finance',
        category: 'Business & Management',
        image: { src: '/images/courses/bsc-hons-accounting-and-finance.webp', alt: 'BSc Hons Accounting and Finance' },
        description:
            'This degree is designed to offer a comprehensive education in accounting principles and financial management for students targeting careers in accounting, finance, or business analytics. Through a blend of theoretical foundations and hands-on experience, you will develop skills in financial reporting, management accounting, corporate finance, auditing, taxation, and risk analysis.',
        duration: '3 Years (full-time ) or 4 Years with Foundation Year',
        highlights: [],
        curriculum: [],
        directoryOrder: 16
    },
    {
        slug: 'bsc-hons-international-business-management',
        title: 'BSc (Hons) International Business Management',
        category: 'Business & Management',
        highlights: [],
        curriculum: [],
        directoryOrder: 17
    },
    {
        slug: 'bsc-hons-business-and-human-resource-management',
        title: 'BSc (Hons) Business and Human Resource Management',
        category: 'Business & Management',
        highlights: [],
        curriculum: [],
        directoryOrder: 18
    },
    {
        slug: 'llb-hons-law',
        title: 'LLB (Hons) Law',
        category: 'Law',
        image: { src: '/images/courses/llb-hons-law.webp', alt: 'LLB Hons Law' },
        description:
            'This honours degree provides a thorough grounding in the principles and practices of law. It covers key legal areas such as contract law, criminal law, constitutional law, property law, and tort law, alongside modules on legal research and professional skills. The course is designed to develop critical thinking, analytical reasoning, and effective communication, preparing students for careers in legal practice or other professions requiring legal expertise. It also meets the academic requirements for those intending to pursue professional legal qualifications such as the Solicitors Qualifying Examination (SQE) or Bar training. Through case studies, moot courts, and practical exercises, students gain hands-on experience in legal argument and problem-solving.',
        duration: '3 Years (Full-time) or 4 Years with Foundation',
        highlights: [],
        curriculum: [],
        directoryOrder: 19
    },
    {
        slug: 'bsc-hons-business-and-healthcare-management',
        title: 'BSc (Hons) Business and Healthcare Management',
        category: 'Health & Social Care',
        highlights: [],
        curriculum: [],
        directoryOrder: 20
    },
    {
        slug: 'bsc-hons-computing',
        title: 'BSc (Hons) Computing',
        category: 'Computing & Technology',
        image: { src: '/images/courses/bsc-hons-computing.webp', alt: 'BSc Hons Computing' },
        description:
            'This degree is designed for students who want to build strong skills across the computing field, it combines theory and practice.',
        duration: '3 Year',
        highlights: [],
        curriculum: [],
        directoryOrder: 21,
        featuredOrder: 4
    },
    {
        slug: 'bsc-hons-public-health',
        title: 'BSc (Hons) Public Health',
        category: 'Health & Social Care',
        highlights: [],
        curriculum: [],
        directoryOrder: 22
    },
    {
        slug: 'bsc-hons-psychology',
        title: 'BSc (Hons) Psychology',
        category: 'Psychology',
        image: { src: '/images/courses/bsc-hons-psychology.webp', alt: 'BSc Hons Psychology' },
        description:
            'This psychology degree is accredited by the British Psychological Society (BPS), which means it meets strict academic standards.',
        duration: '3+ Years (Full-Time)',
        highlights: [],
        curriculum: [],
        directoryOrder: 23,
        featuredOrder: 5
    },
    {
        slug: 'bsc-hons-project-management',
        title: 'BSc (Hons) Project Management',
        category: 'Business & Management',
        image: { src: '/images/courses/bsc-hons-project-management.webp', alt: 'BSc Hons Project Management' },
        description:
            'This course is designed to prepare students for the dynamic and growing field of project management across industries.',
        duration: '3 year (Full-Time) or 4 year (Part-Time)',
        highlights: [],
        curriculum: [],
        directoryOrder: 24,
        featuredOrder: 6
    },
    {
        slug: 'hnd-construction-management',
        title: 'HND in Construction Management for England (Construction Design and Build Technician)',
        directoryTitle: 'HND in Construction Management for England',
        category: 'Construction & Built Environment',
        image: { src: '/images/courses/hnd-construction-management.webp', alt: 'HND in Construction Management' },
        description:
            'This two-year Higher National Diploma is tailored for those entering or advancing within the global construction sector.',
        duration: '2 years (Full-time)',
        highlights: [],
        curriculum: [],
        directoryOrder: 25,
        featuredOrder: 1
    },
    {
        slug: 'hnd-digital-technologies-cyber-security',
        title: 'HND in Digital Technologies for England (Cyber Security)',
        category: 'Computing & Technology',
        image: {
            src: '/images/courses/hnd-digital-technologies-cyber-security.webp',
            alt: 'HND in Digital Technologies Cyber Security'
        },
        description:
            'This two-year Higher National Diploma (HND) offers a progressive and applied curriculum tailored to cyber security.',
        duration: '2 years (Full-time)',
        highlights: [],
        curriculum: [],
        directoryOrder: 26,
        featuredOrder: 2
    },
    {
        slug: 'master-of-business-administration-mba',
        title: 'Master of Business Administration (MBA)',
        category: 'Business & Management',
        highlights: [],
        curriculum: [],
        directoryOrder: 27
    },
    {
        slug: 'msc-data-science-and-cyber-security',
        title: 'MSc Data Science & Cyber Security',
        category: 'Computing & Technology',
        highlights: [],
        curriculum: [],
        directoryOrder: 28
    },
    {
        slug: 'msc-international-project-management',
        title: 'MSc International Project Management',
        category: 'Business & Management',
        highlights: [],
        curriculum: [],
        directoryOrder: 29
    },
    {
        slug: 'llm-international-business-law',
        title: 'LLM International Business Law',
        category: 'Law',
        highlights: [],
        curriculum: [],
        directoryOrder: 30
    },
    {
        slug: 'tourism-and-events-management-fda',
        title: 'Tourism and Events Management (FdA)',
        category: 'Hospitality & Tourism',
        image: { src: '/images/courses/tourism-and-events-management-fda.webp', alt: 'Tourism and Events Management' },
        description:
            'This two-year Foundation Degree offers essential grounding in the fast-growing tourism and events industries.',
        duration: '2 years (Full-time)',
        highlights: [],
        curriculum: [],
        featuredOrder: 3
    },
    // Courses shown in the live Home course marquee but not in the export directory.
    {
        slug: 'foundation-degree-health-and-care-management-fdsc',
        title: 'Foundation Degree Health and Care Management (FdSc)',
        category: 'Health & Social Care',
        image: {
            src: '/images/courses/foundation-degree-health-and-care-management-fdsc.webp',
            alt: 'Foundation Degree Health and Care Management'
        },
        description:
            'This two-year Foundation Degree is designed for individuals who wish to build strong professional and managerial skills within the health and social care sector. The course provides a comprehensive understanding of how healthcare services operate, preparing students to take on leadership and coordination roles in various care environments.',
        duration: '2 years (Full-time)',
        highlights: [],
        curriculum: []
    },
    {
        slug: 'foundation-degree-computing-and-digital-futures-fdsc',
        title: 'Foundation Degree Computing and Digital Futures (FdSc)',
        category: 'Computing & Technology',
        image: {
            src: '/images/courses/foundation-degree-computing-and-digital-futures-fdsc.webp',
            alt: 'Foundation Degree Computing and Digital Futures'
        },
        description:
            'This two-year Foundation Science degree equips you with the skills needed to thrive in today’s digital-driven world. Built around the concept of business transformation through technology, the curriculum covers areas such as artificial intelligence, digital strategy, programming, web and database development, and user-centred design. Emphasis is placed on critical thinking, academic confidence, and real-world applications—there are no traditional exams; instead, you’ll complete practical assessments using industry-standard tools. A major highlight is the Workplace Impact Project, which lets you apply your learning directly in a professional setting.',
        duration: '2 years (Full-time)',
        highlights: [],
        curriculum: []
    },
    {
        slug: 'foundation-degree-business-and-innovation-fda',
        title: 'Foundation Degree Business and Innovation (FdA)',
        category: 'Business & Management',
        image: {
            src: '/images/courses/foundation-degree-business-and-innovation-fda.webp',
            alt: 'Foundation Degree Business and Innovation'
        },
        description:
            'This two-year Foundation Degree is crafted to empower you with the knowledge and skills needed to thrive in today’s fast-paced, innovation-driven business landscape. Alongside foundational modules in finance, digital marketing, and people leadership, the course emphasizes entrepreneurial thinking and business innovation. You’ll build critical analytical and academic confidence through modules designed for real-world applicability, further enhanced by a hands-on Work-Based Project that bridges theory with practical workplace experience.',
        duration: '2 years (Full-time)',
        highlights: [],
        curriculum: []
    },
    {
        slug: 'bsc-hons-supply-chain-management',
        title: 'BSc (Hons) Supply Chain Management',
        category: 'Business & Management',
        image: {
            src: '/images/courses/bsc-hons-supply-chain-management.webp',
            alt: 'BSc Hons Supply Chain Management'
        },
        description:
            'You’ll get practical, up-to-date skills and knowledge needed for a career in supply chain and logistics. The course is built in collaboration with employers to reflect real workplace challenges—so what you learn has direct relevance. You’ll build knowledge progressively: starting from core supply chain, procurement, contract management and project management, then moving into advanced topics such as sustainable and circular supply chain models, operations risk, and digital supply chain technologies (Supply Chain 4.0).',
        duration: '3 year',
        highlights: [],
        curriculum: []
    },
    {
        slug: 'ba-hons-criminology-and-psychology',
        title: 'BA (Hons) Criminology and Psychology',
        category: 'Psychology',
        image: {
            src: '/images/courses/ba-hons-criminology-and-psychology.webp',
            alt: 'BA Hons Criminology and Psychology'
        },
        description:
            'This course combines the study of crime, justice, and criminal behaviour with the science of psychology, offering a deep understanding of why people commit crimes and how society responds. You will explore criminological theories, criminal justice systems, and sociological perspectives, alongside psychological concepts such as cognitive processes, behavioural analysis, and mental health. The course examines topics like criminal profiling, the psychology of offending, rehabilitation strategies, and the impact of crime on victims and communities. Through practical research projects, case studies, and real-world scenarios, you will develop analytical, investigative, and communication skills essential for working in criminal justice, law enforcement, or psychology-related fields.',
        duration: '3 year (Full-time) or 4 Years with Foundation',
        highlights: [],
        curriculum: []
    }
];

/** Tab content imported verbatim from the live course pages (londonlanguageclub.co.uk/course/<live-slug>/). */
const liveCourseTabs: Readonly<Record<string, ReadonlyArray<CourseTab>>> = {
    'ba-hons-business-management-and-entrepreneurship': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BA (Hons) Business Management and Entrepreneurship in the UK'
                    },
                    {
                        type: 'text',
                        content:
                            'This programme is aimed at providing students with both strong business management fundamentals and entrepreneurial skills. You’ll study how businesses operate in dynamic, competitive environments, and develop the mindset to spot opportunities, innovate, and lead new ventures. The course includes collaborative projects, creative problem-solving tasks, and engagement with industry experts. You’ll also build critical soft skills like resilience, creativity, adaptability, and communication, which are essential in the post-COVID business landscape. The curriculum emphasises ethical, sustainable, and socially responsible business practices.'
                    },
                    {
                        type: 'text',
                        content:
                            'The learning mode is flexible: you attend campus for one full day or two evenings per week (depending on your choice), paired with online/blended learning for other parts. This makes it possible to balance other commitments while gaining both theoretical and practical exposure.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 03 years (full-time) or 04 years with foundation year'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Fundamentals of Business Management and Entrepreneurship;\n- Academic Skills;\n- Digital Competency;\n- Communication;\n- Creative &\n- Critical Thinking;\n- Visual & Innovation Thinking'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1 (Level 4)',
                        content:
                            '- Management and Organisational Behaviour\n- Business Innovation and Entrepreneurial Mindset\n- Business Finance and Economy\n- Introduction to Marketing'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2 (Level 5)',
                        content:
                            '- Business Ethics and Sustainability\n- Digital Business & E-Marketing\n- Employee Relations Management\n- Operations & Supply Chain Management'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3 (Level 6)',
                        content:
                            '- Business Policy and Strategy\n- Applied Research Project\n- Leadership Strategy in Innovation'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            'Typical entry involves [UK Level-3 qualifications](https://www.gov.uk/what-different-qualification-levels-mean/list-of-qualification-levels) sufficient to meet UCAS points, plus passes in English and Maths; international/GCE equivalents accepted; English language proficiency required where applicable'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This degree prepares you for roles where leadership, innovation, and adaptability are needed. You’ll be ready to work not just in traditional business roles but also in startups, creative industries, social enterprises, and roles that require strategic thinking and entrepreneurial initiative.'
                    },
                    {
                        type: 'text',
                        content: '[**Career routes**](/career)\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Entrepreneur / Founder of a Startup'
                    },
                    {
                        type: 'chip',
                        text: 'Business Development Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Marketing Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Brand Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Business Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Creative Business Consultant'
                    },
                    {
                        type: 'chip',
                        text: 'Operations or Project Coordinator'
                    },
                    {
                        type: 'text',
                        content:
                            'You may also go on to postgraduate study or specialised certification in business, innovation, or leadership.'
                    }
                ]
            ]
        },
        {
            label: 'FAQ',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '### Q1. How long is the BA (Hons) Business Management and Entrepreneurship course?\n\nThe course runs for 3 years full-time, or 4 years if you include the foundation year. The foundation route is ideal if you need to build your academic skills or don’t yet meet direct entry requirements.\n\n### Q2. What will I study on the BA Business Management and Entrepreneurship degree?\n\nYou’ll cover management and organisational behaviour, business finance, marketing, digital business, operations, business ethics and sustainability, leadership strategy, and a final applied research project. The programme blends theory with real-world projects and industry engagement.\n\n### Q3. What are the entry requirements for this course?\n\nYou’ll typically need UK Level-3 qualifications meeting UCAS points, plus passes in English and Maths. International students can apply with recognised GCE equivalents, and English language proficiency is required where applicable. London Language Club helps you check eligibility for free.\n\n### Q4. What career can I pursue after graduating?\n\nGraduates move into roles such as entrepreneur or startup founder, business development manager, marketing manager, brand manager, business analyst, creative business consultant, and operations coordinator. Many also progress to postgraduate study.\n\n### Q5. Does London Language Club charge for helping me apply?\n\nNo. London Language Club provides free, personalised admissions guidance — including course matching, document preparation, and interview coaching — to help international students apply to UK universities with confidence.'
                    }
                ]
            ]
        }
    ],
    'ba-hons-commercial-music': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BA (Hons) Commercial Music'
                    },
                    {
                        type: 'text',
                        content:
                            'This course is designed for aspiring musicians, producers, and music industry professionals who want to turn their creative passion into a commercially successful career. It covers all aspects of creating, performing, recording, and marketing music in today’s competitive industry. You will explore music production techniques, songwriting, live performance skills, music business management, and digital distribution. The course blends creativity with industry insight, ensuring you understand how to navigate contracts, copyright, promotion, and monetisation. You will work on practical projects, collaborate with other musicians, and gain hands-on experience in professional studios and live venues. Industry networking, guest lectures, and optional placements provide valuable opportunities to connect with professionals and understand real-world workflows.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 years (Full-time) or 4 Years with Foundation'
                    },
                    {
                        type: 'text',
                        content: 'Optional Placement Year Available'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Introduction to Music and Sound\n- Digital Media Skills\n- Creative Industries Overview\n- Academic and Professional Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Music Theory and Songwriting\n- Introduction to Music Production\n- Live Performance Techniques\n- Music Industry Overview\n- Marketing for Musicians'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Advanced Music Production\n- Creative Project Development\n- Artist and Repertoire (A&R) Practices\n- Live Event Management\n- Music Licensing and Copyright'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Professional Portfolio Development\n- Commercial Music Entrepreneurship\n- Global Music Markets\n- Final Major Project (original composition, performance, or production)'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates from this course will have the skills to succeed in a range of music-related careers, from performing and producing to managing artists and organising events. You will gain both the creative and business expertise needed to thrive in the evolving music landscape, with a strong focus on adaptability and entrepreneurial thinking. Opportunities exist in music production companies, record labels, live event organisations, media platforms, and freelance creative work.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Music Producer'
                    },
                    {
                        type: 'chip',
                        text: 'Songwriter'
                    },
                    {
                        type: 'chip',
                        text: 'Performing Artist'
                    },
                    {
                        type: 'chip',
                        text: 'Artist Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Live Event Coordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Music Marketing Executive'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study, such as an MA in Music Production, Music Business, or related creative disciplines.'
                    }
                ]
            ]
        }
    ],
    'ba-hons-computer-games-art': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BA (Hons) Computer Games Art'
                    },
                    {
                        type: 'text',
                        content:
                            'This course is designed to develop students’ artistic and technical skills in creating visual content for computer games. It covers 2D and 3D art, character design, environment modeling, animation, and game asset production. Students learn industry-standard software and workflows, combining creativity with an understanding of game development pipelines. The curriculum includes practical projects, teamwork, and portfolio building, preparing graduates to meet the evolving demands of the gaming industry.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 years (Full-time) or 4 Years with Foundation'
                    },
                    {
                        type: 'text',
                        content: 'Optional Placement Year Available'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Drawing and Visual Communication\n- Digital Art Fundamentals\n- 3D Modeling Basics\n- Professional Development'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Introduction to Games Art\n- 2D Art and Concept Design\n- 3D Modeling and Texturing\n- Animation Basics\n- Academic and Professional Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Character and Environment Modeling\n- Advanced 3D Techniques\n- Digital Sculpting and Rigging\n- Game Asset Creation and Optimization\n- Collaborative Game Projects'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Portfolio Development\n- Advanced Animation and Visual Effects\n- Industry Practice and Professional Development\n- Undergraduate Major Project (real-world or self-directed game art project)'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This course equips students with the artistic and technical skills to succeed in the competitive games industry. Graduates develop professional portfolios showcasing a range of game art assets and have opportunities for placements and collaborations with industry partners. Career services assist with job applications, interviews, and networking events targeted at game studios and digital media companies.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Games Artist'
                    },
                    {
                        type: 'chip',
                        text: '3D Modeler'
                    },
                    {
                        type: 'chip',
                        text: 'Character Artist'
                    },
                    {
                        type: 'chip',
                        text: 'Environment Artist'
                    },
                    {
                        type: 'chip',
                        text: 'Texture Artist'
                    },
                    {
                        type: 'chip',
                        text: 'Concept Artist'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study, including MA in Games Art, Digital Animation, or related disciplines.'
                    }
                ]
            ]
        }
    ],
    'ba-hons-computer-games-design': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BA (Hons) Computer Games Design'
                    },
                    {
                        type: 'text',
                        content:
                            'This course prepares students to design and develop engaging computer games by combining creative storytelling, game mechanics, programming basics, and user experience design. Students explore game theory, level design, interactive storytelling, and prototyping techniques. The curriculum balances artistic creativity with technical skills, encouraging collaboration and problem-solving in game development teams. Through practical projects and portfolio building, students gain experience in creating compelling gameplay and immersive digital environments.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 Years (Full-time) or 4 Years with Foundation'
                    },
                    {
                        type: 'text',
                        content: 'Optional Placement Year Available'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Introduction to Game Design\n- Visual Communication\n- Basic Programming Concepts\n- Professional Development'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Principles of Game Design\n- Storytelling and Narrative in Games\n- Level and Environment Design\n- Introduction to Game Programming\n- Academic and Professional Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Advanced Game Mechanics\n- User Experience (UX) and Interface Design\n- Prototyping and Playtesting\n- Collaborative Game Development\n- Game Audio and Sound Design'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Portfolio and Industry Project\n- Advanced Interactive Design\n- Emerging Technologies in Games\n- Undergraduate Major Project (real-world or self-directed game design project)'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This course equips students with the skills needed to succeed in the fast-paced games industry. Graduates develop comprehensive portfolios and gain experience working on live projects and teams. Support is provided for internships, placements, and networking with industry professionals. Career services assist with job applications, interview preparation, and connecting with game studios and digital media companies.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Game Designer'
                    },
                    {
                        type: 'chip',
                        text: 'Level Designer'
                    },
                    {
                        type: 'chip',
                        text: 'UX/UI Designer for Games'
                    },
                    {
                        type: 'chip',
                        text: 'Game Producer'
                    },
                    {
                        type: 'chip',
                        text: 'Interactive Media Developer'
                    },
                    {
                        type: 'chip',
                        text: 'Narrative Designer'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study, including MA in Game Design, Interactive Media, or related fields.'
                    }
                ]
            ]
        }
    ],
    'ba-hons-criminology-and-psychology': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BA (Hons) Criminology and Psychology'
                    },
                    {
                        type: 'text',
                        content:
                            'This course combines the study of crime, justice, and criminal behaviour with the science of psychology, offering a deep understanding of why people commit crimes and how society responds. You will explore criminological theories, criminal justice systems, and sociological perspectives, alongside psychological concepts such as cognitive processes, behavioural analysis, and mental health. The course examines topics like criminal profiling, the psychology of offending, rehabilitation strategies, and the impact of crime on victims and communities. Through practical research projects, case studies, and real-world scenarios, you will develop analytical, investigative, and communication skills essential for working in criminal justice, law enforcement, or psychology-related fields.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 4 years (Full-time) or 4 Years with Foundation'
                    },
                    {
                        type: 'text',
                        content: 'Optional Placement Year Available'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Introduction to Criminology\n- Introduction to Psychology\n- The Criminal Justice System\n- Academic and Professional Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Crime and Society\n- Principles of Criminology\n- Introduction to Cognitive Psychology\n- Criminal Law Basics\n- Developmental Psychology'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Criminal Behaviour and Psychology\n- Policing and Crime Prevention\n- Social Psychology\n- Research Methods in Criminology & Psychology\n- Victimology'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Advanced Criminological Theory\n- Forensic Psychology\n- Psychology of Offending and Rehabilitation\n- Final Major Project or Dissertation'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates will be equipped for roles across criminal justice, mental health, rehabilitation, and social services. The dual expertise in criminology and psychology opens opportunities in offender rehabilitation, victim support, law enforcement, and policy development. The course also provides a strong foundation for further training in forensic psychology or postgraduate study.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Forensic Psychologist (with further training)'
                    },
                    {
                        type: 'chip',
                        text: 'Probation Officer'
                    },
                    {
                        type: 'chip',
                        text: 'Criminal Justice Researcher'
                    },
                    {
                        type: 'chip',
                        text: 'Prison Rehabilitation Coordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Police Officer or Investigator'
                    },
                    {
                        type: 'chip',
                        text: 'Victim Support Officer'
                    },
                    {
                        type: 'text',
                        content:
                            'They may also pursue postgraduate study in Forensic Psychology, Criminal Justice, or Applied Criminology.'
                    }
                ]
            ]
        }
    ],
    'ba-hons-fashion-management-and-marketing': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BA (Hons) Fashion Management & Marketing in the UK'
                    },
                    {
                        type: 'text',
                        content:
                            'This course focuses on the business and marketing aspects of the fashion industry, equipping students with skills in brand management, consumer behaviour, retail strategy, and digital marketing. It covers key topics such as fashion supply chains, trend analysis, marketing communications, and sustainability in fashion business. Students gain practical experience through projects, case studies, and industry placements, preparing them for roles that blend creativity with strategic business thinking in the fast-paced global fashion market.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 Years (Full-time) or 4 Years with Foundation'
                    },
                    {
                        type: 'text',
                        content: 'Optional Placement Year Available'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Introduction to Business and Marketing\n- Communication Skills\n- Research Methods\n- Professional Development'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Principles of Marketing\n- Introduction to Fashion Business\n- Consumer Behaviour\n- Digital Marketing Fundamentals\n- Academic and Professional Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Fashion Brand Management\n- Retail Management and Merchandising\n- Sustainable Fashion Business\n- Marketing Communications\n- Data Analysis for Fashion'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Strategic Fashion Marketing\n- Global Fashion Supply Chain\n- Fashion Entrepreneurship\n- Undergraduate Major Project (industry-based or independent study)'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This course prepares students for diverse roles in fashion marketing and management by combining theoretical knowledge with practical application. Students build strong portfolios and gain industry experience through placements and live projects. Career services provide support with job applications, interviews, and connections with leading fashion brands and retailers.'
                    },
                    {
                        type: 'text',
                        content: '[**Career routes**](/career)\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Fashion Marketing Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Brand Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Retail Buyer'
                    },
                    {
                        type: 'chip',
                        text: 'Merchandiser'
                    },
                    {
                        type: 'chip',
                        text: 'Fashion PR Executive'
                    },
                    {
                        type: 'chip',
                        text: 'Digital Marketing Specialist'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study, including MSc in Marketing, Fashion Management, or related business disciplines.'
                    }
                ]
            ]
        },
        {
            label: 'FAQ',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '### Q1. What is a BA (Hons) Fashion Management & Marketing degree?\n\nIt’s an undergraduate honours degree that combines fashion industry knowledge with business, marketing, and brand management. You’ll learn how fashion brands grow, how consumers behave, and how retailers, buyers, and marketers work together in the [global fashion market](https://www.statista.com/outlook/emo/fashion/worldwide?srsltid=AfmBOorA4wNL15pD4lBYikVkczRtE4mf3IpjhUbKAPlU0yxaDSywq-Je).\n\n### Q2. How long does the BA (Hons) Fashion Management & Marketing course take?\n\nThe course is 3 years full-time, or 4 years with a foundation year. An optional placement year is also available, so the full journey can take up to 5 years if you choose both the foundation and a placement.\n\n### Q3. What subjects will I study on this course?\n\nModules include principles of marketing, consumer behaviour, fashion brand management, retail and merchandising, marketing communications, sustainable fashion business, digital marketing, global fashion supply chain, fashion entrepreneurship, and a final major project.\n\n### Q4. What careers can I pursue after graduation?\n\nGraduates move into roles such as fashion marketing manager, brand manager, retail buyer, merchandiser, fashion PR executive, and digital marketing specialist. You can also continue to postgraduate study in marketing, fashion management, or related business fields.\n\n### Q5. Can I take a placement year during this course?\n\nYes, an optional placement year is available. It gives you the chance to work with fashion retailers, agencies, or brands, build industry contacts, and apply what you’ve learned — making you far more employable when you graduate.'
                    }
                ]
            ]
        }
    ],
    'ba-hons-fashion': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BA (Hons) Fashion Degree in the UK'
                    },
                    {
                        type: 'text',
                        content:
                            'This course is designed to develop creativity, technical skills, and industry knowledge in fashion design, marketing, and merchandising. Students explore key areas such as garment construction, textile science, fashion illustration, trend forecasting, and brand development. The curriculum encourages innovation and critical thinking, blending practical workshops with theoretical study. Students work on real-world projects and build professional portfolios, preparing them for diverse careers in the dynamic fashion industry.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 years (Full-time) or 4 Years with Foundation'
                    },
                    {
                        type: 'text',
                        content: 'Optional Placement Year Available'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Introduction to Fashion Design\n- Textile Fundamentals\n- Drawing and Visual Communication\n- Professional Development'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Fashion Design Principles\n- Textile Technology\n- Fashion Illustration\n- History of Fashion\n- Academic and Professional Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Garment Construction Techniques\n- Trend Forecasting and Analysis\n- Fashion Marketing and Branding\n- Digital Fashion Design\n- Collaborative Projects'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Advanced Fashion Design\n- Sustainable Fashion Practices\n- Portfolio Development\n- Undergraduate Major Project (client briefs or self-directed project)'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This course equips students with the skills to succeed in the competitive fashion industry. Graduates develop strong portfolios showcasing their creative and technical expertise. Industry placements and projects provide valuable experience. [Career services](/career) assist with job applications, interviews, and networking with fashion companies and studios.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Fashion Designer'
                    },
                    {
                        type: 'chip',
                        text: 'Textile Designer'
                    },
                    {
                        type: 'chip',
                        text: 'Fashion Buyer'
                    },
                    {
                        type: 'chip',
                        text: 'Merchandiser'
                    },
                    {
                        type: 'chip',
                        text: 'Fashion Marketing Executive'
                    },
                    {
                        type: 'chip',
                        text: 'Product Developer'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study, including MA in Fashion Design, Fashion Marketing, or related fields.'
                    }
                ]
            ]
        },
        {
            label: 'FAQ',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '### Q1. How long is the BA (Hons) Fashion degree?\n\nThe BA (Hons) Fashion degree is 3 years full-time, or 4 years if you begin with a foundation year. You can also choose an optional placement year, which gives you hands-on experience inside the fashion industry before your final year.\n\n### Q2. What modules are covered on the BA (Hons) Fashion course?\n\nCore modules include fashion design principles, textile technology, fashion illustration, history of fashion, garment construction, trend forecasting, fashion marketing and branding, digital fashion design, sustainable fashion practices, portfolio development, and a final major project.\n\n### Q3. Do I need a portfolio to apply for BA (Hons) Fashion?\n\nMost UK universities ask to see a creative portfolio showing your design thinking, drawings, and any fashion-related work. [London Language Club](https://www.facebook.com/londonlanguageclub) can advise you on what to include and help you present your portfolio professionally, all free of charge.\n\n### Q4. What jobs can I do after a BA (Hons) Fashion degree?\n\nGraduates work as fashion designers, textile designers, fashion buyers, merchandisers, fashion marketing executives, and product developers. You can also progress to a Master’s in Fashion Design, Fashion Marketing, or a related specialism.\n\n### Q5. Is a placement year available on the BA (Hons) Fashion course?\n\nYes, an optional placement year is available. It lets you work with fashion brands, studios, or retailers to gain real industry experience, [expand your network](https://www.immerse.education/student-life/health-and-wellness/how-to-network-as-student/), and strengthen your portfolio before you graduate.'
                    }
                ]
            ]
        }
    ],
    'ba-hons-graphic-design': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BA (Hons) Graphic Design'
                    },
                    {
                        type: 'text',
                        content:
                            'This course is designed to develop students’ creativity, technical skills, and conceptual understanding in graphic design. It covers essential design principles, visual communication, digital media, typography, branding, and user experience. Students engage in hands-on projects, portfolio development, and collaborative work, learning to solve real-world design challenges across print, digital, and motion graphics. The curriculum encourages innovation and critical thinking, preparing graduates for dynamic careers in advertising, marketing, publishing, and digital industries.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 Years (Full-time) or 4 Years with Foundation'
                    },
                    {
                        type: 'text',
                        content: 'Optional Placement Year Available'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Design Fundamentals\n- Drawing and Visual Communication\n- Digital Skills and Software\n- Professional Development'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Principles of Graphic Design\n- Typography and Layout\n- Digital Imaging and Illustration\n- Creative Concepts and Visual Thinking\n- Academic and Professional Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Branding and Identity Design\n- User Experience and Interface Design\n- Motion Graphics and Animation\n- Design Research and Development\n- Collaborative Projects'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Advanced Graphic Design Practice\n- Portfolio Development\n- Contemporary Issues in Design\n- Undergraduate Major Project (client briefs or self-directed project)'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This course prepares students for creative roles by blending academic knowledge with practical experience. Final-year projects involve working with real clients or personal portfolios to demonstrate design expertise. Graduates gain proficiency in industry-standard software and build professional networks through placements and workshops. Career services support job applications, interviews, and creative industry connections.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Graphic Designer'
                    },
                    {
                        type: 'chip',
                        text: 'Brand Designer'
                    },
                    {
                        type: 'chip',
                        text: 'Digital Content Creator'
                    },
                    {
                        type: 'chip',
                        text: 'UI/UX Designer'
                    },
                    {
                        type: 'chip',
                        text: 'Motion Graphics Artist'
                    },
                    {
                        type: 'chip',
                        text: 'Creative Director'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study, including MA in Graphic Design, Digital Media, or related fields.'
                    }
                ]
            ]
        }
    ],
    'ba-hons-hospitality-management-and-leadership': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BA (Hons) Hospitality Management and Leadership'
                    },
                    {
                        type: 'text',
                        content:
                            'This programme focuses on developing knowledge and skills for those interested in leadership roles in hospitality and events. You’ll cover core areas such as hospitality finance, strategic decision-making, event venue/promotion, customer experience, digital marketing/branding, sustainable planning, and leadership & entrepreneurship. Teaching is via lectures, guest lectures, group work, seminars, field trips, and live creative event projects.'
                    },
                    {
                        type: 'text',
                        content:
                            'You also use virtual learning tools to support material access and communication. Key transferable skills such as interpersonal skills, strategic thinking, ethical understanding, and operational management are built into the programme so that you are work-ready in both operational and managerial roles.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 years (or 4 years with the Foundation pathway)'
                    },
                    {
                        type: 'text',
                        content:
                            'Study Mode: Full-time, Flexible Learning—on campus and online, with classes on weekdays, evenings, and weekends'
                    },
                    {
                        type: 'text',
                        content:
                            'Foundation Pathway: A foundation in Design & Creative Business is available for students who do not meet Level 4 entry requirements'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 4 (Year 1)',
                        content:
                            '- Introduction to Hospitality – Concepts and Practices\n- Global Hospitality Environment\n- Hospitality Marketing and Customer Experience\n- Leadership & Entrepreneurship in Hospitality Industry'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 5 (Year 2)',
                        content:
                            '- Hospitality Finance in Market Context\n- Managing People – Contemporary Issues and Challenges\n- Hospitality Business Strategy and Decision Making\n- Live Creative Events Project'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 6 (Year 3)',
                        content:
                            '- Hospitality Research Project\n- Digital Marketing and Branding\n- Sustainable Practices and Planning\n- Personal Branding and Career Planning'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- UCAS tariff points required, based on Level 3 qualifications (A-Levels, BTEC, etc.)\n- Four GCSEs (or equivalent) including English (or equivalent communication qualification)\n- Foundation year option if Level 3 requirements not met'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Hotel Area Manager / General Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Event Manager / Venue Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Conference Centre Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Hospitality Finance / Operations Lead'
                    },
                    {
                        type: 'chip',
                        text: 'Marketing & Branding roles specific to hospitality or events'
                    },
                    {
                        type: 'chip',
                        text: 'Tourism Officer or Travel Manager'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates may also pursue further study or specialist leadership programmes in hospitality, events or business management.'
                    }
                ]
            ]
        }
    ],
    'bmus-hons-music-production-and-sound-engineering': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BMUS (Hons) Music Production & Sound Engineering'
                    },
                    {
                        type: 'text',
                        content:
                            'This course is tailored for individuals passionate about the technical and creative aspects of music creation. It equips you with the skills to record, produce, mix, and master music for a variety of genres and platforms. You will learn to operate industry-standard recording equipment, software, and digital audio workstations, while developing an understanding of acoustics, signal processing, and sound design. The programme also covers the business side of music, including rights management, contracts, and promotion, ensuring you are prepared for a career in a fast-paced industry. Practical experience is at the heart of the course — you will work in professional studio environments, collaborate with musicians and producers, and develop a portfolio that showcases your abilities. Industry projects, guest lectures, and networking opportunities help you build valuable connections and real-world insight.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 years (Full-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Fundamentals of Music Production\n- Sound Engineering Basics\n- Studio Recording Techniques\n- Music Theory for Producers\n- Introduction to the Music Industry'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Advanced Mixing and Mastering\n- Sound Design and Synthesis\n- Live Sound Engineering\n- Collaborative Studio Project\n- Music Licensing and Distribution'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Professional Portfolio Development\n- Advanced Audio Post-Production\n- Music Entrepreneurship and Marketing\n- Final Major Project (EP, album, or sound design portfolio)'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates will leave with the technical expertise and creative confidence to work in music production, live sound, or audio engineering across a variety of industries. They will be able to produce and engineer professional-quality audio, adapt to emerging technologies, and manage music projects from concept to release. Opportunities exist in recording studios, live venues, broadcast media, film, gaming, and as independent producers or engineers.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Music Producer'
                    },
                    {
                        type: 'chip',
                        text: 'Sound Engineer'
                    },
                    {
                        type: 'chip',
                        text: 'Mixing/Mastering Engineer'
                    },
                    {
                        type: 'chip',
                        text: 'Live Sound Technician'
                    },
                    {
                        type: 'chip',
                        text: 'Audio Post-Production Specialist'
                    },
                    {
                        type: 'chip',
                        text: 'Sound Designer'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study in Music Technology, Sound Design, or related creative and technical fields.'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-accounting-and-finance': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) Accounting and Finance'
                    },
                    {
                        type: 'text',
                        content:
                            'This degree is designed to offer a comprehensive education in accounting principles and financial management for students targeting careers in accounting, finance, or business analytics. Through a blend of theoretical foundations and hands-on experience, you will develop skills in financial reporting, management accounting, corporate finance, auditing, taxation, and risk analysis.'
                    },
                    {
                        type: 'text',
                        content:
                            'The curriculum addresses contemporary issues such as FinTech, ESG and sustainability in finance, equity markets, and digital innovation. Ethical decision-making, global financial environments, and compliance frameworks are embedded throughout the program.'
                    },
                    {
                        type: 'text',
                        content:
                            'Practical exposure comes via simulations in Bloomberg Financial Markets Labs, case studies based on real company data, and projects aligned with industry standards. Graduates emerge with strong analytical capabilities, strategic decision-making skills, and a readiness for professional accountancy qualification pathways.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 2 years (Full-time) or 4 Years with Foundation Year'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 4 (Year 1)',
                        content:
                            '- Financial & Management Accounting with Digital Systems\n- How to Do Business\n- Financial Environment & Analysis\n- International Business & Market Dynamics\n- Organisational Behaviour & AI (Future of Work)'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 5 (Year 2)',
                        content:
                            '- Financial Management\n- Introduction to Financial Reporting\n- Performance Management\n- Taxation in the UK\n- Ruskin Module (Industry-related elective, 15 credits)'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 6 (Year 3)',
                        content:
                            '- Corporate Governance & Auditing\n- International Financial Reporting\n- Capital Markets & Investment\n- Undergraduate Major Project (research or case‑study based)'
                    }
                ]
            ]
        },
        {
            label: 'Optional Pathways',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- Foundation Year modules prep students for Year 1 with Business Studies, Academic Literacies, Research Methods, and study skills\n- Placement year option allows real-world work experience between Years 2 and 3'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'During your final year, the Major Project gives you hands-on experience in applying financial skills to practical problems, preparing you for roles in audit, financial planning, corporate finance, and investment analysis. The use of Bloomberg Financial Markets Labs from Year 1 enhances familiarity with industry tools and improves employment readiness.'
                    },
                    {
                        type: 'text',
                        content:
                            'Students also benefit from targeted employability support, including CV-building workshops, mock interviews, networking events, and guest lectures from finance professionals. Many gain part-time roles or placements during the course, boosting real-world exposure. The programme carries professional accreditation and offers exemptions from up to nine professional exams across ACCA, CIMA, ICAEW, and CIPFA.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Chartered Accountant (ACCA / ICAEW / CIMA / CIPFA routes)'
                    },
                    {
                        type: 'chip',
                        text: 'Financial Analyst / Investment Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Corporate Finance Executive'
                    },
                    {
                        type: 'chip',
                        text: 'Risk & Compliance Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Audit & Assurance Specialist'
                    },
                    {
                        type: 'chip',
                        text: 'Management Accountant'
                    },
                    {
                        type: 'chip',
                        text: 'Portfolio Manager / Wealth Management Advisor'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates may also continue to postgraduate study, such as an MSc in Accounting & Finance, or an MBA in International Finance.'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-business-and-financial-management': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) Business and Financial Management'
                    },
                    {
                        type: 'text',
                        content:
                            'This degree offers a strong combined foundation in both business management and finance. Students study the theory and practice of financial markets, corporate finance, risk management, and business strategy. Alongside this, there is emphasis on sustainability, ethical behavior, and the impact of digital transformation in the financial world.'
                    },
                    {
                        type: 'text',
                        content:
                            'You’ll build skills through case studies, projects, and real-world assessments—such as reports, presentations, and financial analysis. You’ll also work on a major undergraduate project where academic and practical parts combine. The course aims to produce graduates who are ready to make decisions in business settings where financial insight is key, and who understand both functional business processes and advanced financial tools.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 years (standard) or 4 years including a foundation year'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year (optional)',
                        content:
                            '- Critical Thinking Skills\n- Data Skills\n- Professional Development Skills\n- Research Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Academic and Professional Skills\n- Sustainable Business in the Contemporary Environment\n- Financial Markets and Institutions\n- Business Finance'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Managing Human Resources\n- Sustainability in Career Development\n- Entrepreneurial Finance\n- Principles and Practice of Marketing\n- Budgeting and Financial Risk Management'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Executing Business Strategy\n- Leadership and Change Management\n- Corporate Financial Management in the Digital Age\n- Undergraduate Major Project (Business and Financial Analysis)'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- 96 UCAS tariff points from 3 A-Levels or equivalent\n- GCSEs including English and Maths at specified minimum grades\n- English language proficiency (e.g. IELTS ~6.0) required if English is not your first language'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates will leave with both business management and finance skills. The blend of analytical finance tools and business acumen makes them attractive for roles that require understanding both financial and managerial perspectives. This degree also supports employability through applied assessments, guest lectures, and opportunities to practise real skills.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Financial Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Finance Manager or Controller'
                    },
                    {
                        type: 'chip',
                        text: 'Corporate Finance Officer'
                    },
                    {
                        type: 'chip',
                        text: 'Accounting Assistant / Technician'
                    },
                    {
                        type: 'chip',
                        text: 'Risk Management, Budgeting & Forecasting roles'
                    },
                    {
                        type: 'chip',
                        text: 'Private Wealth / Investment Advisory'
                    },
                    {
                        type: 'chip',
                        text: 'Banking / FinTech Analyst'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-business-and-healthcare-management': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) Business and Healthcare Management'
                    },
                    {
                        type: 'text',
                        content:
                            'This course blends essential business management skills with specialist knowledge of the healthcare sector. It is designed for students who want to lead, manage, and innovate in healthcare organisations while maintaining a focus on quality patient care.\nStudents will learn about healthcare systems, policy development, strategic leadership, operations management, financial planning, and ethics in healthcare. The programme emphasises decision-making, resource allocation, and team leadership within healthcare contexts.\nThrough practical case studies, industry projects, and placements, students gain hands-on experience to prepare for management roles in hospitals, clinics, care facilities, and healthcare policy organisations. This degree is ideal for individuals aiming to bridge the gap between business efficiency and healthcare excellence.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 Years or 4 Years with Foundation'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content: '- Communication Skills\n- Data Skills\n- Research Methods\n- Professional Development'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Principles of Healthcare Management\n- Business and Academic Skills\n- Organisational Behaviour\n- Fundamentals of Business Finance\n- Introduction to Healthcare Systems'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Healthcare Operations Management\n- Risk and Quality in Healthcare\n- Managing People and Teams\n- Healthcare Policy and Ethics\n- Business Strategy and Analysis'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Leadership in Healthcare Organisations\n- Sustainability and Innovation in Healthcare\n- Contemporary Issues in Global Health\n- Undergraduate Major Project (real-world consultancy or healthcare case study)'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This course prepares graduates for leadership and management positions in healthcare by combining academic theory with sector-specific practice. The final-year project often involves tackling real healthcare challenges, enabling students to apply strategic thinking and operational skills in a live environment. Students gain familiarity with digital healthcare management tools, policy frameworks, and quality standards, preparing them for both public and private healthcare sectors. Career services offer targeted support such as interview coaching, CV workshops, and networking opportunities with healthcare employers.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Healthcare Administrator'
                    },
                    {
                        type: 'chip',
                        text: 'Hospital or Clinic Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Operations Manager (Healthcare)'
                    },
                    {
                        type: 'chip',
                        text: 'Healthcare Policy Advisor'
                    },
                    {
                        type: 'chip',
                        text: 'Quality and Compliance Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Healthcare Consultant'
                    },
                    {
                        type: 'chip',
                        text: 'Public Health Project Lead'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study, including an MSc in Healthcare Management, MSc in Public Health, or MBA with a healthcare leadership focus.'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-business-and-human-resource-management': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons Business and Human Resource Management'
                    },
                    {
                        type: 'text',
                        content:
                            'This course integrates core business management principles with specialised human resource (HR) practices. Students learn how to manage organisational behaviour, recruitment, performance management, employee relations, and strategic HR planning. Emphasising both theoretical frameworks and practical applications, the course prepares students to support business goals through effective people management and leadership in diverse organisational settings.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 Years or 4 Years with Foundation'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year (if applicable)',
                        content:
                            '- Introduction to Business and Study Skills\n- Communication and Research Methods\n- Fundamentals of Organisational Behaviour'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Principles of Business Management\n- Introduction to Human Resource Management\n- Organisational Behaviour\n- Business Communication and Professional Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Recruitment and Selection Practices\n- Employee Relations and Engagement\n- Performance Management and Development\n- Employment Law and Ethics'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Strategic Human Resource Management\n- Leadership and Change Management\n- Talent Management and Workforce Planning\n- Final Project / Dissertation'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates are prepared for a wide range of HR and business management roles, including HR Officer, Recruitment Consultant, Training and Development Specialist, Employee Relations Advisor, and Business Manager. The course equips students with the skills to influence organisational effectiveness through people management.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Human Resource Officer'
                    },
                    {
                        type: 'chip',
                        text: 'Recruitment Consultant'
                    },
                    {
                        type: 'chip',
                        text: 'Training and Development Specialist'
                    },
                    {
                        type: 'chip',
                        text: 'Employee Relations Advisor'
                    },
                    {
                        type: 'chip',
                        text: 'Business Manager'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also pursue postgraduate qualifications such as MSc Human Resource Management or an MBA with a focus on leadership and organisational development.'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-computing': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) Computing'
                    },
                    {
                        type: 'text',
                        content:
                            'This degree is designed for students who want to build strong skills across the computing field. It covers a broad range of areas including programming, databases, web development, cloud computing, software engineering, cyber security, and data analysis.'
                    },
                    {
                        type: 'text',
                        content:
                            'The programme blends theory with hands-on practice, allowing you to gain experience in coding, database design, application development, data visualisation, and real-world project work. As technology evolves rapidly, this course prepares you with the latest digital skills to thrive in today’s and tomorrow’s computing industry.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 years (Full-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 4 (Year 1)',
                        content:
                            '- Academic Skills and Professional Development\n- Computer Systems and Security\n- Databases\n- Programming\n- Web Authoring\n- Productivity and Collaboration Tools'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 5 (Year 2)',
                        content:
                            '- Human-Computer Interaction\n- Data Analytics and Visualisation\n- IT Project Management\n- Systems Analysis and Design\n- Elective options: Advanced Databases, Object-Oriented Programming, Digital Business, or Ethics/Quality/Sustainability'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 6 (Year 3)',
                        content:
                            '- Data Mining\n- Managing Innovation and Change\n- Computing Project\n- Optional pathways: Technical route or Information Systems route'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- Two A-Level subjects (or equivalent) plus GCSEs (or equivalent)\n- Alternative routes available for applicants with professional experience\n- English proficiency: IELTS 6.0 overall (minimum 5.5 in each component)'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This degree prepares you with both technical and problem-solving skills, making you job-ready for roles in IT, software development, data, cloud services, and cyber security. Employers value the practical and industry-focused training, which is enhanced by project work and opportunities to specialise.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Software Developer / Software Engineer'
                    },
                    {
                        type: 'chip',
                        text: 'Web Developer / Full-Stack Developer'
                    },
                    {
                        type: 'chip',
                        text: 'Data Analyst / Data Visualisation Specialist'
                    },
                    {
                        type: 'chip',
                        text: 'Database Administrator'
                    },
                    {
                        type: 'chip',
                        text: 'Cyber Security Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Cloud Services Engineer'
                    },
                    {
                        type: 'chip',
                        text: 'IT Project Coordinator'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-digital-marketing-and-management': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) Digital Marketing'
                    },
                    {
                        type: 'text',
                        content:
                            'This programme is made for students who want to build a solid foundation in digital marketing before progressing to honours level. It begins with a foundation year covering business fundamentals and academic skills, then moves into core digital marketing topics. You’ll learn the tools and techniques that businesses need today—social media strategy, SEO, brand and content development, UX/CX design, analytics and campaign planning.'
                    },
                    {
                        type: 'text',
                        content:
                            'The course emphasizes hands-on work: you’ll create real campaigns, build content, work with internships (Level 5) and use simulation tools. Assessments are practical: portfolio pieces, pitches, strategy plans, content creation, and analytical tasks. You’ll also benefit from industry-aligned accreditations and resources like digital labs, branded software tools, and access to expert practitioners.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 4 years (including foundation year)'
                    },
                    {
                        type: 'text',
                        content:
                            'Accreditation / Memberships in progress / available: Digital Marketing Institute, Chartered Institute of Marketing, UX Design Institute etc.'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Preparing for University Success\n- Exploring the Business Environment\n- Advancing your Academic Skills\n- Becoming an Effective Leader\n- Planning for Your Future Success\n- Investigation & Innovation Project'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 4',
                        content:
                            '- Understanding Digital Marketing\n- Content Production\n- Audience Fundamentals\n- Managing Social Media\n- Building Digital Platforms\n- Resource Management'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 5',
                        content:
                            '- Digital Advertising\n- Search Engine Optimisation and Copywriting\n- User Experience Design\n- Digital Marketing Campaigns\n- Research for Digital Marketing\n- Digital Internship'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 6',
                        content:
                            '- Digital Marketing Analytics\n- Global Brand Management\n- Digital Marketing Strategy\n- Strategic Customer Experience Design\n- Digital Public Relations\n- Digital Marketing Showcase'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This degree equips you with the latest digital marketing skills: strategy, content, analytics, campaign planning, brand building, UX/CX, SEO etc. You’ll graduate with a strong portfolio demonstrating both creative and technical capability. The foundation year also ensures you have a good grounding in business and academic skills, which employers value.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Digital Marketing Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Digital Marketing Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Social Media Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Content Strategist'
                    },
                    {
                        type: 'chip',
                        text: 'Copywriter'
                    },
                    {
                        type: 'chip',
                        text: 'UX/CX Specialist'
                    },
                    {
                        type: 'chip',
                        text: 'SEO Specialist'
                    },
                    {
                        type: 'chip',
                        text: 'Email Marketing Specialist'
                    },
                    {
                        type: 'chip',
                        text: 'PPC Manager'
                    },
                    {
                        type: 'text',
                        content:
                            'If desired, graduates can also move into specialised master’s programmes, leadership roles, or industry certifications in digital marketing.'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-international-business-management': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) International Business Management'
                    },
                    {
                        type: 'text',
                        content:
                            'This course prepares students to understand and navigate the complexities of global business environments. It covers international trade, cross-cultural management, global marketing strategies, and international finance. Students develop skills in strategic decision-making, market analysis, and global operations management, equipping them to work effectively in multinational corporations and dynamic international markets.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content:
                            'Duration: 3 Years (Full-time) or 4 Years including optional Foundation or Placement Year'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year (if applicable)',
                        content:
                            '- Introduction to Business and Study Skills\n- Communication and Research Methods\n- Fundamentals of Global Business'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Principles of Business Management\n- Introduction to International Business\n- Marketing Principles\n- Organisational Behaviour'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- International Trade and Economics\n- Cross-Cultural Management\n- Global Marketing Strategies\n- International Finance'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Strategic International Business\n- Global Supply Chain Management\n- International Business Law and Ethics\n- Final Project / Dissertation'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates are equipped for careers in multinational corporations, international marketing, global supply chain management, business consultancy, and international finance. Roles include International Business Manager, Export Manager, Global Marketing Executive, and Business Development Manager.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'International Business Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Export Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Global Marketing Executive'
                    },
                    {
                        type: 'chip',
                        text: 'Business Development Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Business Consultant'
                    },
                    {
                        type: 'text',
                        content:
                            'Postgraduate study options include MSc International Business, MBA with a global focus, or specialised master’s degrees in international trade and management.'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-international-hospitality-and-tourism-management': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) International Hospitality and Tourism Management'
                    },
                    {
                        type: 'text',
                        content:
                            'This three-year BSc (Hons) International Hospitality and Tourism Management degree is designed to provide students with the expertise and practical skills required to thrive in the global hospitality and tourism industry. The programme covers essential areas such as hospitality operations, tourism management, customer service excellence, event coordination, and strategic business planning, offering a well-rounded understanding of both operational and managerial aspects of the sector.'
                    },
                    {
                        type: 'text',
                        content:
                            'Students gain hands-on experience through case studies, industry projects, and work-based assignments, developing problem-solving, leadership, and communication skills. Graduates are prepared to manage, innovate, and lead within a variety of hospitality and tourism settings, including hotels, resorts, events, travel organisations, and tourism boards.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 years (Full-time)'
                    },
                    {
                        type: 'text',
                        content: 'Location : London or Online'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1 (Level 4)',
                        content:
                            '- Introduction to Hospitality and Tourism Management\n- Customer Service and Professional Practice\n- Principles of Business Management\n- Academic Skills for Hospitality and Tourism\n- Work-Based Project'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2 (Level 5)',
                        content:
                            '- Tourism Operations and Management\n- Hospitality Marketing and Revenue Management\n- Event and Conference Management\n- Research Methods for Hospitality and Tourism\n- Applied Project'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3 (Level 6)',
                        content:
                            '- Strategic Hospitality and Tourism Management\n- Leadership and Organisational Behaviour\n- Sustainable Practices in Hospitality and Tourism\n- Dissertation / Research Project\n- Professional Development in Hospitality and Tourism'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- Academic Qualifications: Level 3 qualification or equivalent\n- Work Experience: Relevant experience may be considered through non-standard entry routes\n- English Proficiency: Equivalent to GCSE English Grade C/4 or CEFR B2\n- Mature Applicants: May be assessed based on work or vocational experience if no formal qualifications\n- Interview: Academic interview required'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates develop the practical, managerial, and strategic skills necessary to excel in the hospitality and tourism sector. Applied projects and real-world learning experiences prepare students to manage operations, lead teams, and innovate in a competitive, service-oriented environment.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Hotel Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Tourism Operations Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Event and Conference Coordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Hospitality Marketing Executive'
                    },
                    {
                        type: 'chip',
                        text: 'Travel Consultant'
                    },
                    {
                        type: 'chip',
                        text: 'Resort Manager'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study or obtain professional qualifications in hospitality and tourism management.'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-project-management': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) Project Management'
                    },
                    {
                        type: 'text',
                        content:
                            'This course is designed to prepare students for the dynamic and growing field of project management across industries. It focuses on building core skills in planning, executing, and managing complex projects using modern methodologies such as Agile, Scrum, and PRINCE2. Students will explore project lifecycle management, budgeting, risk assessment, stakeholder communication, leadership, and quality control.'
                    },
                    {
                        type: 'text',
                        content:
                            'You will also engage with real-world scenarios to develop your ability to manage resources, lead teams, and deliver successful outcomes within time and cost constraints. The curriculum integrates digital project tools and considers the impact of sustainability, innovation, and global collaboration in modern project delivery. This degree is ideal for individuals looking to lead initiatives in sectors such as construction, IT, healthcare, logistics, or business transformation.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 Years (Full-time) or 3+ Years (Part-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Principles of Project Management\n- Business and Academic Skills\n- Organisational Behaviour\n- Fundamentals of Business Finance\n- Introduction to Operations and Supply Chain Management'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Agile Project Management\n- Risk and Quality Management\n- Procurement and Contract Management\n- Managing People and Teams\n- Business Strategy and Analysis'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Project Governance and Control\n- Sustainability and Ethics in Projects\n- Contemporary Issues in Project Management\n- Undergraduate Major Project (real-world consultancy or case study)'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This course prepares students for professional roles by combining academic theory with practical project management experience. The final-year project involves working on live industry problems, helping to build skills directly transferable to employment. Students gain familiarity with tools like MS Project, Trello, and Gantt software while learning how to lead and coordinate cross-functional teams. The course content aligns with standards set by professional bodies like APM and PMI, helping graduates progress toward certification.'
                    },
                    {
                        type: 'text',
                        content:
                            'Students often undertake internships or placement years to build hands-on experience, and the university’s career services support job applications, mock interviews, and networking opportunities with employers from diverse industries.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Project Manager (Construction, IT, Business, Engineering)'
                    },
                    {
                        type: 'chip',
                        text: 'Operations Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Change and Transformation Lead'
                    },
                    {
                        type: 'chip',
                        text: 'Project Planner or Coordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Risk and Compliance Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Scrum Master or Agile Coach'
                    },
                    {
                        type: 'chip',
                        text: 'Logistics and Supply Chain Project Manager'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study, including an MSc in Project Management or MBA with a project leadership focus.'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-psychology': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) Psychology'
                    },
                    {
                        type: 'text',
                        content:
                            'This psychology degree is accredited by the British Psychological Society (BPS), which means graduates (with at least a 2:2 grade) are eligible for the Graduate Basis for Chartered Membership. The programme introduces you to the fundamental and contemporary areas of psychology – such as cognitive, developmental, social, biological, and research psychology – and gives you flexibility through a wide range of electives so you can tailor your degree with interests like sport & exercise, health, coaching, counselling, neuropsychology, or forensic psychology.'
                    },
                    {
                        type: 'text',
                        content:
                            'Arden emphasises student support, employability, and real-world application. You’ll study via both online and blended learning modes, with access to an extensive digital library and research tools (software like Jamovi, Gorilla for experiments) plus opportunities for voluntary or work-based experience. Assessments are built around authentic tasks (presentations, reports, role-plays, project work) rather than exams. A major independent research project in your final year helps you specialize while cementing academic and professional skills.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3+ Years (Part-time)'
                    },
                    {
                        type: 'text',
                        content:
                            'Accreditation: British Psychological Society (BPS) – Graduate Basis for Chartered Membership eligibility with 2:2 or above'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 4',
                        content:
                            '- Introduction to Studying Psychology\n- Social Psychology\n- Exploring Research in Psychology\n- Developmental Psychology\n- Biological Psychology\n- Cognitive Psychology'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 5',
                        content:
                            '- Qualitative Research Methods\n- Quantitative Research Methods\n- Personality and Intelligence\n- Positive Psychology\n- Elective modules (choose two) such as: Forensic Psychology; Sport & Exercise Psychology; Occupational Psychology; Clinical & Health Psychology; Child Development & Educational Psychology; Coaching Psychology'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 6',
                        content:
                            '- Professional Development (20 credits)\n- Research Project (40 credits)\n- Three electives (choose from): Counselling Psychology: Mental Health & Illness; Behavioural Neuroscience & Neuropsychology; Political Psychology; Cyber Psychology; Gender & Sexuality'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'You’ll graduate with both deep psychological knowledge and transferable skills employers value – analysis, communication, research, empathy, ethical awareness, understanding human behaviour. These are useful in many sectors beyond clinical psychology, such as health, education, marketing, HR, community and social services.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Mental Health Practitioner or Therapist'
                    },
                    {
                        type: 'chip',
                        text: 'Counsellor'
                    },
                    {
                        type: 'chip',
                        text: 'Data Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Human Resources / Well-being Specialist'
                    },
                    {
                        type: 'chip',
                        text: 'Education / Child Development Roles'
                    },
                    {
                        type: 'chip',
                        text: 'Forensic / Occupational / Clinical Psychology (with further training)'
                    },
                    {
                        type: 'chip',
                        text: 'Research Assistant or Psychologist in training'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-public-health': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) Public Health'
                    },
                    {
                        type: 'text',
                        content:
                            'This course equips students with the knowledge and skills to address complex public health issues at local, national, and global levels. It blends theory with practical application, focusing on health promotion, disease prevention, policy development, and the management of health services. Students explore topics such as epidemiology, health data analysis, environmental health, and health inequalities, while gaining an understanding of the social and economic factors that influence health outcomes.\nYou will engage with real-world public health challenges, developing your ability to design interventions, influence policy, and work with diverse communities. The curriculum incorporates global health perspectives, ethical considerations, and the use of digital tools for health monitoring and research. This degree is ideal for those aiming to work in healthcare systems, NGOs, policy-making bodies, or international health agencies.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 years (Full-time) or 4 Years with Foundation'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Academic and Communication Skills\n- Data Skills for Health Studies\n- Introduction to Social and Health Sciences\n- Research and Study Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Principles of Public Health\n- Introduction to Epidemiology\n- Global and Environmental Health\n- Health and Society\n- Introduction to Health Promotion and Behaviour Change'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Epidemiology and Disease Prevention\n- Public Health Policy and Systems\n- Biostatistics and Data Analysis\n- Health Economics and Resource Management\n- Community Health and Engagement'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Leadership and Management in Public Health\n- Health Inequalities and Social Determinants\n- Global Health Challenges\n- Undergraduate Major Project (research dissertation or applied project)'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- Standard entry: At least 60 Level 2/3 credits, with a minimum of 15 at Level 3 (e.g., GCSEs, A-Levels, BTECs)\n- Non-standard entry: Around 2 years of relevant work experience (some within the past year)\n- English language proficiency: IELTS 6.0 (minimum 5.5 in all components) or equivalent'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This course prepares graduates to work across a range of public health settings, combining academic knowledge with applied skills. Students gain experience in health research, policy analysis, and program development, while engaging with health organisations, government agencies, and NGOs. The final-year project allows students to tackle real public health problems, applying evidence-based approaches to develop solutions. Career services offer tailored support, including placement opportunities, CV workshops, and networking events with industry professionals.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Public Health Officer'
                    },
                    {
                        type: 'chip',
                        text: 'Epidemiologist'
                    },
                    {
                        type: 'chip',
                        text: 'Health Promotion Specialist'
                    },
                    {
                        type: 'chip',
                        text: 'Community Health Coordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Health Policy Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Global Health Consultant'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates can also progress to postgraduate study, including a Master of Public Health (MPH), MSc in Global Health or Epidemiology, or a PhD in Public Health or Health Policy.'
                    }
                ]
            ]
        }
    ],
    'bsc-hons-supply-chain-management': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'BSc (Hons) Supply Chain Management'
                    },
                    {
                        type: 'text',
                        content:
                            'You’ll get practical, up-to-date skills and knowledge needed for a career in supply chain and logistics. The course is built in collaboration with employers to reflect real workplace challenges—so what you learn has direct relevance. You’ll build knowledge progressively: starting from core supply chain, procurement, contract management and project management, then moving into advanced topics such as sustainable and circular supply chain models, operations risk, and digital supply chain technologies (Supply Chain 4.0).'
                    },
                    {
                        type: 'text',
                        content:
                            'You study through real-world style assessments—not exams—involving case studies, consulting tasks, logistics modelling, stakeholder engagement, and a final project working with industry partners. It supports flexibility: you can study fully online through Arden’s digital campus “ilearn” if you prefer, and still get the same content and tutor support as on-campus options.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 years'
                    },
                    {
                        type: 'text',
                        content: 'Delivery Mode: Online'
                    },
                    {
                        type: 'text',
                        content:
                            'Accreditations: Full exemption from educational requirements for Chartered Membership of both CILT (Chartered Institute of Logistics & Transport) and CIPS (Chartered Institute of Procurement & Supply)'
                    },
                    {
                        type: 'text',
                        content: 'Flexibility: You may take 3-9 years to complete (many aim for 3-6 years)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 4',
                        content:
                            '- Business Research Methods and Analysis\n- Business Consulting\n- Principles of Procurement and Contract Management\n- Governance in a Global Business Environment\n- Introduction to Project Management\n- Elective modules such as Digital Skills & Professional Development or Technology & Innovation'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 5',
                        content:
                            '- Operations and Supply Chain Management\n- Agile Project Management\n- Sustainable & Circular Supply Chain Management\n- Applied Logistics Management\n- Operational Risk & Resilience\n- Electives: Digital & Social Media Marketing; AI & Big Data Analytics'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 6',
                        content:
                            '- Digital Supply Chain 4.0\n- Strategic Supply Chain Management\n- Quality Management\n- Social Value Networks\n- Logistics & Supply Chain Research Project'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'On graduation, you’ll be ready for roles in supply chain, logistics, procurement, quality management, or operational planning. Because the course is built with industry input and has professional accreditations, many employers recognise the qualification and the exemptions it provides.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Supply Chain Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Logistics Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Strategic Sourcing Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Procurement Specialist or Buyer'
                    },
                    {
                        type: 'chip',
                        text: 'Quality Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Supply Chain Solution Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Production Planner'
                    },
                    {
                        type: 'chip',
                        text: 'Purchasing Manager'
                    }
                ]
            ]
        }
    ],
    'foundation-courses': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Foundation Courses'
                    },
                    {
                        type: 'text',
                        content:
                            'The Foundation Courses are designed to help students who do not meet the traditional entry requirements for direct admission into undergraduate degree programmes. This four-year pathway includes an initial foundation year that develops the essential academic skills and subject knowledge required for successful progression into higher-level study.\n\nThe foundation year focuses on strengthening key skills such as academic writing, mathematics, computing, communication, and presentation techniques. It also introduces students to the fundamentals of the modern business environment, providing valuable context for future learning.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: '**Duration:** 4 years'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'text',
                        content:
                            'The foundation year includes the following modules:\n\n- **Research Skills**\n- **Professional Communication in Health & Social Care**\n- **Data Skills**\n- **Personal and Professional Development in Health & Social Care**'
                    },
                    {
                        type: 'text',
                        content:
                            'These modules are designed to develop essential skills for academic success and professional growth. While the foundation year modules are consistent across most courses, the Health & Social Care course includes specialized modules tailored to that field.'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            'Applicants should have:\n\n- A Level 3 qualification or equivalent\n- GCSE English and Maths at Grade C/4 or CEFR B2 (testing available on campus if required)\n- Applicants aged 21+ without formal qualifications may be considered based on work or vocational experience\n- All applicants must pass an academic interview'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'The foundation year prepares students for a range of undergraduate degree courses, equipping them with the academic skills necessary for success. Graduates will be well-prepared to pursue careers in various fields, depending on their chosen degree pathway. The programme’s emphasis on developing critical thinking, communication, and research skills ensures that students are ready to meet the demands of higher education and the professional world.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates may pursue positions such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Business Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Marketing Coordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Human Resources Assistant'
                    },
                    {
                        type: 'chip',
                        text: 'Healthcare Administrator'
                    },
                    {
                        type: 'chip',
                        text: 'Financial Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Event Planner'
                    },
                    {
                        type: 'chip',
                        text: 'Legal Assistant'
                    },
                    {
                        type: 'text',
                        content:
                            'This foundation year also provides a pathway to further academic qualifications, including bachelor’s degrees in various disciplines.'
                    }
                ]
            ]
        }
    ],
    'foundation-degree-applied-business-management-fda': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Foundation Degree Applied Business Management (FdA)'
                    },
                    {
                        type: 'text',
                        content:
                            'This two-year Foundation Degree prepares you for a dynamic career in business by combining essential theoretical insight with real-world application. Beginning with the ‘My Toolkit for Success’ orientation, the programme builds your academic capabilities and transitions you seamlessly into higher education.\n\nIn Year 1, you’ll develop a solid grounding in the modern business environment, digital strategy, marketing, academic research, and innovation. Year 2 takes you deeper through applied leadership, agile operational techniques, and creative business projects. The Creative Business Project and Data-Driven Decision Making modules ensure you’re equipped to navigate contemporary business challenges while fostering innovation and strategic thinking.\n\nUpon completing the course, you can either enter the workforce or progress to a BA (Hons) in Business Management and Entrepreneurship top-up, expanding your qualifications and career prospects.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 2 years (Full-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1 (Level 4)',
                        content:
                            '- Contemporary Business Environment (30 credits)\n- Marketing in the Digital Age (30 credits)\n- Digital Transformation and Business Innovation (30 credits)\n- Academic Skills for Success (30 credits)'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 5 (Year 2)',
                        content:
                            '- Leading and Managing Real-World Businesses (30 credits)\n- Agility and Operational Excellence (30 credits)\n- Creative Business Project (30 credits)\n- Data-Driven Decision Making (30 credits)'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- Entry typically requires Level 3 qualifications totaling at least 56 UCAS points.\n- Relevant work experience may also be considered in lieu of formal qualifications.\n- GCSEs in English and Mathematics (Grade C / 4 or equivalent) are required.\n- International applicants should hold an overall IELTS score of 6.0 with a minimum of 5.5 in each component.'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'The programme equips you with both strategic and practical skills essential for modern business roles—it’s ideal for creative thinkers and strategic problem-solvers. Potential career pathways include Business Analyst, Marketing Assistant, Project Coordinator, Operations Support, and Entrepreneur. Completion also opens the door to a BA (Hons) top-up degree to further boost your professional trajectory.'
                    },
                    {
                        type: 'text',
                        content:
                            '**Career routes**\nOn successful completion of this course, you’ll be prepared for a wide range of career paths in business, management and the creative industries, such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Business Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Marketing Assistant'
                    },
                    {
                        type: 'chip',
                        text: 'Project Coordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Operations Support'
                    },
                    {
                        type: 'chip',
                        text: 'Entrepreneur or Small Business Owner'
                    },
                    {
                        type: 'text',
                        content:
                            'You will also develop the adaptability, communication, and critical thinking skills valued by employers in both commercial and non-profit sectors.'
                    }
                ]
            ]
        }
    ],
    'foundation-degree-business-and-innovation-fda': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Foundation Degree Business and Innovation (FdA)'
                    },
                    {
                        type: 'text',
                        content:
                            'This two-year Foundation Degree is crafted to empower you with the knowledge and skills needed to thrive in today’s fast-paced, innovation-driven business landscape. Alongside foundational modules in finance, digital marketing, and people leadership, the course emphasizes entrepreneurial thinking and business innovation. You’ll build critical analytical and academic confidence through modules designed for real-world applicability, further enhanced by a hands-on Work-Based Project that bridges theory with practical workplace experience.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 2 years (Full-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            'Digital Marketing, Innovation, Finance, People Management, Academic Skills, and a Work-Based Project — designed to apply learning in a real organisational context'
                    },
                    {
                        type: 'accordion',
                        title: 'Entry Requirements',
                        content:
                            '- Arden supports non-standard entry paths, meaning your work experience as well as previous qualifications can be taken into account\n- They offer full support online and on-site'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates will emerge with a blend of innovative, strategic, and transferable skills—highly sought after across industries. This degree prepares you for entrepreneurial ventures, early management roles, and lays the groundwork for progressing to higher academic qualifications such as a BA (Hons) in a related field. Arden’s strong focus on employability ensures enhanced career readiness.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nPotential opportunities include:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Junior Manager or Team Leader in dynamic business settings'
                    },
                    {
                        type: 'chip',
                        text: 'Entrepreneur or Start-Up Operator'
                    },
                    {
                        type: 'chip',
                        text: 'Marketing Executive focusing on digital strategies'
                    },
                    {
                        type: 'chip',
                        text: 'Business Development Assistant'
                    },
                    {
                        type: 'chip',
                        text: 'Progression into higher-level business roles or BA (Hons) top-up programmes'
                    }
                ]
            ]
        }
    ],
    'foundation-degree-computing-and-digital-futures-fdsc': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Foundation Degree Computing and Digital Futures (FdSc)'
                    },
                    {
                        type: 'text',
                        content:
                            'This two-year Foundation Science degree equips you with the skills needed to thrive in today’s digital-driven world. Built around the concept of business transformation through technology, the curriculum covers areas such as artificial intelligence, digital strategy, programming, web and database development, and user-centred design. Emphasis is placed on critical thinking, academic confidence, and real-world applications—there are no traditional exams; instead, you’ll complete practical assessments using industry-standard tools. A major highlight is the Workplace Impact Project, which lets you apply your learning directly in a professional setting.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 2 years (Full-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 4 (Year 1) — 30 credits each:',
                        content:
                            '- Digital Skills for the Modern Workplace\n- Learning for Life: Skills for Study and Work (Computing)\n- Principles of Problem Solving and Programming\n- Web and Database Technologies'
                    },
                    {
                        type: 'accordion',
                        title: 'Level 5 (Year 2) — 30 credits each:',
                        content:
                            '- Business Intelligence\n- Digital Business Transformation\n- User-Centred Design\n- Workplace Impact Project — Applied Work-Based Learning for Computing and Design'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- Standard entry: At least 60 Level 2/3 credits, with a minimum of 15 at Level 3 (e.g., GCSEs, A-Levels, BTECs)\n- Non-standard entry: Around 2 years of relevant work experience (some within the past year)\n- English language proficiency: IELTS 6.0 (minimum 5.5 in all components) or equivalent'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This practical and accessible programme prepares you for a range of roles across the digital and tech industries, from programming and system design to digital transformation and strategy. You graduate with both domain-specific technical skills and transferable capabilities—poised for both immediate employment and progression to a full honours-level degree.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Junior Software or Web Developer'
                    },
                    {
                        type: 'chip',
                        text: 'User Experience (UX) Designer'
                    },
                    {
                        type: 'chip',
                        text: 'Digital Transformation Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Business Intelligence Assistant'
                    },
                    {
                        type: 'chip',
                        text: 'IT Support Technician'
                    },
                    {
                        type: 'chip',
                        text: 'IT Project Coordinator'
                    },
                    {
                        type: 'text',
                        content:
                            'There’s also a clear pathway to continue into the final year (Level 6) of a related BSc (Hons) programme, enhancing both career opportunities and academic credentials.'
                    }
                ]
            ]
        }
    ],
    'foundation-degree-health-and-care-management-fdsc': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Foundation Degree Health and Care Management (FdSc)'
                    },
                    {
                        type: 'text',
                        content:
                            'This two-year Foundation Degree is designed for individuals who wish to build strong professional and managerial skills within the health and social care sector. The course provides a comprehensive understanding of how healthcare services operate, preparing students to take on leadership and coordination roles in various care environments.\n\nBlending academic theory with hands-on practice, the programme focuses on key areas such as health service management, policy implementation, quality assurance, and leadership in care. Students will gain the confidence to evaluate and improve service delivery, ensuring safe and effective care for patients and service users.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 2 years (Full-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Introduction to Health and Care Management\n- Service Delivery in Health and Social Care\n- Leadership and Management in Practice\n- Health Policy and Regulation\n- Academic Skills for Practice\n- Work-Based Project'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Strategic Management in Health and Care\n- Quality Improvement and Risk Management\n- Managing People and Teams in Care Settings\n- Research and Evidence-Based Practice\n- Professional Development in Health and Care\n- Capstone Project / Work-Based Learning'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- Standard entry: Level 3 qualification or equivalent\n- Applicants with relevant work experience may be considered through non-standard entry routes\n- English proficiency required (GCSE English or equivalent)\n- Support available for online and on-campus learners'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates emerge with a combination of managerial, analytical, and practical skills valued across health and social care sectors. The course prepares students for roles that involve managing teams, improving service delivery, and ensuring compliance with regulatory standards. Hands-on projects and workplace-based learning provide practical experience, enhancing employability and readiness for leadership positions.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nPotential opportunities include'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Health Services Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Care Team Leader or Supervisor'
                    },
                    {
                        type: 'chip',
                        text: 'Quality Improvement Officer'
                    },
                    {
                        type: 'chip',
                        text: 'Community Health Coordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Policy and Compliance Officer'
                    },
                    {
                        type: 'chip',
                        text: 'Project Officer in Health and Care Services'
                    },
                    {
                        type: 'chip',
                        text: 'Pathway to top-up degrees or postgraduate study in healthcare management'
                    }
                ]
            ]
        }
    ],
    'foundation-degree-hospitality-and-event-management-fda': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Foundation Degree Hospitality and Event Management (FdA)'
                    },
                    {
                        type: 'text',
                        content:
                            'This two-year foundation degree integrates creative thinking with practical business skills, tailored for the global hospitality and events sector. You’ll begin with a supportive two-week “My Toolkit for Success” programme that builds your academic confidence and professional development. The curriculum emphasises project-based learning, industry engagement, and critical reflection—enabling you to apply theory to real-world contexts while honing your employability skills.\n\nIn Year 1, you explore the foundations of the hospitality and events industry, digital innovation, marketing in the digital age, and academic research skills. Year 2 advances into leadership, immersive event design, strategic decision-making, and culminates in a Creative Events Project—a live brief requiring sustainable, real-world solutions.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 2 years (Full-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Introduction to Hospitality and Events Management (30 credits)\n- Marketing in the Digital Age (30 credits)\n- Digital Transformation and Business Innovation (30 credits)\n- Academic Skills for Success (30 credits)'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Leading and Managing Real-World Businesses (30 credits)\n- Event Design and Experience Creation (30 credits)\n- Strategy and Decision-Making for Hospitality Businesses (30 credits)\n- Creative Events Project (30 credits)'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- Typically: Foundation-level qualifications such as a Level 3 diploma or equivalent (e.g., 48 UCAS points).\n- Applicants without formal qualifications may be considered based on relevant work experience and an interview.\n- Grade C / Level 4 in GCSE English and Maths, or equivalent Level 2 qualifications.'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'You’ll be prepared for a range of roles in hospitality and events, including event coordination, venue management, hospitality operations, and marketing roles in the visitor economy sector. The degree provides both practical skills and creative competence, offering a route to further study or immediate entry into the workforce. gn to digital transformation and strategy. You graduate with both domain-specific technical skills and transferable capabilities—poised for both immediate employment and progression to a full honours-level degree.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nPossible career paths include:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Event Coordinator / Producer'
                    },
                    {
                        type: 'chip',
                        text: 'Hospitality Supervisor / Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Venue & Guest Services Coordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Conference or Exhibition Planner'
                    },
                    {
                        type: 'chip',
                        text: 'Corporate Events & Marketing Support'
                    },
                    {
                        type: 'text',
                        content:
                            'Completion of this programme also enables progression to a BA (Hons) Top-Up Degree in a related field, further enhancing career and academic progression.'
                    }
                ]
            ]
        }
    ],
    'hnd-construction-management': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'HND in Construction Management for England (Construction Design and Build Technician)'
                    },
                    {
                        type: 'text',
                        content:
                            'This two-year Higher National Diploma is tailored for those entering or advancing within the global construction sector. It blends hands-on learning—such as site inspections, live projects, and expert guest lectures—with theoretical foundations in construction practices, management, sustainability, and digital technology. Developed to equip students with both practical skills and an understanding of contemporary industry trends, the course positions graduates to meet employer expectations across a range of construction roles.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 2 years (Full-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1 (15 credits each):',
                        content:
                            '- Building Information Modelling\n- Construction Design Project (Pearson-set)\n- Construction Technology\n- Digital Applications for Construction Information\n- Financial Management & Business Practices in Construction\n- Legal & Statutory Responsibilities in Construction\n- Tender & Procurement\n- The Construction Environment'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2 (15 credits each):',
                        content:
                            '- Advanced Construction Drawing & Detailing\n- Construction Technology for Complex Buildings Projects\n- Contracts & Management\n- Group Project (Pearson-set)\n- Maintenance & Operations\n- Personal Professional Development\n- Project Management\n- Sustainable Methods of Construction'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- Aged 18+ with a Level 3 qualification or Access to Higher Education certificate.\n- GCSE English and Maths at Grade C/4 or CEFR B2 (applicants may test on campus if required).\n- Applicants aged 21+ without formal qualifications may be admitted based on work or vocational experience.\n- All applicants must pass an academic interview.'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Upon completion, graduates develop skills highly valued across the construction industry—like construction design, site management, health & safety, and project coordination. The curriculum’s real-world approach ensures readiness for roles that demand both technical competence and strategic understanding.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates may pursue positions such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Assistant Design Co-ordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Design & Build Co-ordinator'
                    },
                    {
                        type: 'chip',
                        text: 'Construction Site Supervisor'
                    },
                    {
                        type: 'chip',
                        text: 'Construction Design Technician'
                    },
                    {
                        type: 'chip',
                        text: 'Site Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Project Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Health & Safety Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Planning Supervisor'
                    }
                ]
            ]
        }
    ],
    'hnd-digital-technologies-cyber-security': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'HND in Digital Technologies for England (Cyber Security)'
                    },
                    {
                        type: 'text',
                        content:
                            'The HND in Digital Technologies for England (Cyber Security) is a two-year, full-time Higher National Diploma [(HND)](https://universitycompare.com/advice/student/hnd) offers a progressive and applied curriculum tailored for students aiming to launch a career in digital technologies and cybersecurity.'
                    },
                    {
                        type: 'text',
                        content:
                            '- Year 1 introduces essential tech concepts such as programming, networking (including cloud), cybersecurity fundamentals, big data visualization, innovation, and professional practice in the digital economy.\n- Year 2 advances those capabilities with specialized studies in applied cryptography, cloud-based security practices, business intelligence, digital sustainability, the Internet of Things (IoT), emerging technologies, information security management, and practical, real-world learning through a work-based project.'
                    },
                    {
                        type: 'text',
                        content:
                            'Throughout, the programme emphasizes hands-on learning, with assessments based on projects, portfolios, presentations, tests, and real-life case analysis—eliminating formal exams. It also cultivates transferable skills like teamwork, analysis, and independent study.'
                    },
                    {
                        type: 'heading',
                        text: 'Why Study the HND in Digital Technologies for England (Cyber Security)?'
                    },
                    {
                        type: 'text',
                        content:
                            'This programme suits learners who prefer applied learning to theory-heavy study. Across two years you complete eight 15-credit modules each year, building the technical knowledge and professional habits that employers look for in the digital economy. Because the qualification focuses on cyber security, you gain a specialist edge in one of the most in-demand areas of technology while still covering the core skills every digital professional needs.'
                    },
                    {
                        type: 'text',
                        content:
                            'The HND in Digital Technologies for England (Cyber Security) also develops transferable skills such as teamwork, analysis and independent study, so you graduate with both technical ability and the confidence to work as part of a team.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 2 years (Full-time)'
                    },
                    {
                        type: 'text',
                        content: 'Intakes: October, January, and June'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Big Data and Visualisation (15 credits)\n- Cyber Security (15 credits)\n- Innovation and Digital Transformation (15 credits)\n- Networking (15 credits)\n- Networking in the Cloud (15 credits)\n- Professional Practice in the Digital Economy (15 credits)\n- Programming (15 credits)\n- Security (15 credits)'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Applied Cryptography in the Cloud (15 credits)\n- Applied Security in the Cloud (15 credits)\n- Business Intelligence (15 credits)\n- Digital Sustainability (15 credits)\n- Emerging Technologies (15 credits)\n- Information Security Management in the Cloud (15 credits)\n- Internet of Things (15 credits)\n- Work-Based Learning in the Digital Economy (15 credits)'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- Aged 18+ with a Level 3 qualification (e.g., A-Level, BTEC, Access to HE certificate)\n- English proficiency: GCSE Grade C/4 or CEFR B2 (with testing offered if needed)\n- Must pass an academic interview\n- Mature applicants (21+) with relevant work experience may be considered under non-standard entry'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates develop both technical and transferable skills suited for roles in tech and cybersecurity. Potential career paths include:'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'IT Support Technician'
                    },
                    {
                        type: 'chip',
                        text: 'Software Developer'
                    },
                    {
                        type: 'chip',
                        text: 'Network Technician'
                    },
                    {
                        type: 'chip',
                        text: 'Risk Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'Business Intelligence Analyst'
                    },
                    {
                        type: 'chip',
                        text: 'IoT Developer'
                    },
                    {
                        type: 'chip',
                        text: 'Digital Technologist'
                    },
                    {
                        type: 'chip',
                        text: 'Cyber Security Analyst'
                    },
                    {
                        type: 'text',
                        content:
                            'This qualification opens immediate employment pathways and provides a bridge to further study—such as a degree-level (BA/BSc) top-up in Cyber Security, Digital Technologies, or Computing—enhancing both academic and career advancement prospects.'
                    }
                ]
            ]
        }
    ],
    'llb-hons-law': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'LLB (Hons) Law'
                    },
                    {
                        type: 'text',
                        content:
                            'This honours degree provides a thorough grounding in the principles and practices of law. It covers key legal areas such as contract law, criminal law, constitutional law, property law, and tort law, alongside modules on legal research and professional skills. The course is designed to develop critical thinking, analytical reasoning, and effective communication, preparing students for careers in legal practice or other professions requiring legal expertise. It also meets the academic requirements for those intending to pursue professional legal qualifications such as the Solicitors Qualifying Examination (SQE) or Bar training. Through case studies, moot courts, and practical exercises, students gain hands-on experience in legal argument and problem-solving.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 3 Years (Full-time) or 4 Years with Foundation'
                    },
                    {
                        type: 'text',
                        content: 'Optional Placement Year Available'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Foundation Year',
                        content:
                            '- Introduction to Law\n- Academic Skills for Legal Study\n- Legal Research Methods\n- Fundamentals of Legal Systems'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Contract Law\n- Criminal Law\n- Public Law\n- Legal Systems and Sources of Law\n- Introduction to Legal Skills'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Tort Law\n- Property Law\n- Equity and Trusts\n- European Union Law\n- Legal Research and Writing'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 3',
                        content:
                            '- Advanced Contract and Tort Law\n- Human Rights Law\n- Commercial Law\n- Dissertation or Major Project\n- Optional modules such as Employment Law, Family Law, or International Law'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates will have the knowledge and skills necessary for a range of legal and related professions. This degree forms a solid foundation for those intending to become solicitors, barristers, legal executives, or work in legal advisory, compliance, or public policy roles.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Solicitor (with further professional training)'
                    },
                    {
                        type: 'chip',
                        text: 'Barrister (with further professional training)'
                    },
                    {
                        type: 'chip',
                        text: 'Legal Executive'
                    },
                    {
                        type: 'chip',
                        text: 'Paralegal'
                    },
                    {
                        type: 'chip',
                        text: 'Legal Advisor or Consultant'
                    },
                    {
                        type: 'chip',
                        text: 'Compliance Officer'
                    },
                    {
                        type: 'chip',
                        text: 'Public Policy Advisor'
                    },
                    {
                        type: 'text',
                        content:
                            'Further professional qualifications such as the SQE or Bar Professional Training Course (BPTC) are typically required for practising law. Postgraduate study in specialised areas of law is also common.'
                    }
                ]
            ]
        }
    ],
    'llm-international-business-law': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'LLM international Business Law'
                    },
                    {
                        type: 'text',
                        content:
                            'You will develop the analytical and critical skills essential for formulating legal arguments.\n\n- Learn the knowledge and transferable skills needed to stand out to future employers.\n- Online learning provides additional flexibility with your studies.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content:
                            '**Campus:** London (Multiple locations: Fitzrovia, Harrow, Holborn, Kingsbury, Southall, Wembley)'
                    },
                    {
                        type: 'text',
                        content: '**Duration:** 1 year (full-time)'
                    },
                    {
                        type: 'text',
                        content: '**Available Starts:** January 2027, May 2027'
                    },
                    {
                        type: 'text',
                        content: '**Study Mode:** Full-time'
                    },
                    {
                        type: 'text',
                        content: '**UK Tuition Fee:** £8,496 per academic year (AY 26/27)'
                    },
                    {
                        type: 'text',
                        content: '**International Fee:** £17,500 per academic year (AY 26/27)'
                    },
                    {
                        type: 'text',
                        content: '**Delivered in Partnership with:** University of Greater Manchester'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'chip',
                        text: 'Corporate Governance (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'International Business Law'
                    },
                    {
                        type: 'chip',
                        text: 'International Human Rights Law (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Individual Employment Law (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Public International Law (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Legal Tech/Fin Tech (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Financial and Economic Crime (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Independent Legal Research Project (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'International Dispute Resolution (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Islamic Insurance (Takaful) (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Islamic Business Transaction Law (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'International Marketing Management (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Corporate and Social Responsibility (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Corporate Reporting (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Strategic Management and Leadership (Optional)*'
                    },
                    {
                        type: 'chip',
                        text: 'Dissertation'
                    },
                    {
                        type: 'chip',
                        text: 'Research Skills and Methods in Law'
                    }
                ]
            ]
        },
        {
            label: 'Entry requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            'You are normally expected to have successfully completed an honours degree (or equivalent) in a relevant subject and have appropriate work experience. You may be required to attend an interview and/or provide a portfolio of work.\n\n### Additional Criteria\n\n- If English is not your first language you will need to complete a Secure English Language Test at IELTS 7.0 or equivalent with no band less than 6.5\n- Applicants who do not possess the above qualifications but have substantial managerial or employment experience may be considered for entry on to this course.\n- All application forms need to be accompanied by a reflective overview of the managerial responsibilities undertaken to date. A letter of reference on headed paper from the current/most recent employer should also be provided clearly showing length of employment and a breakdown of roles and responsibilities.\n- We may wish to interview potential applicants as part of the application process.'
                    }
                ]
            ]
        },
        {
            label: 'Career',
            sections: [
                [
                    {
                        type: 'chip',
                        text: 'Government legal policy roles'
                    },
                    {
                        type: 'chip',
                        text: 'Civil service'
                    },
                    {
                        type: 'chip',
                        text: 'Forensic accountant'
                    },
                    {
                        type: 'chip',
                        text: 'Local government officer'
                    },
                    {
                        type: 'chip',
                        text: 'Business management and leadership'
                    },
                    {
                        type: 'chip',
                        text: 'A huge range of roles in the corporate world'
                    },
                    {
                        type: 'chip',
                        text: 'CEO'
                    },
                    {
                        type: 'chip',
                        text: 'Company secretary'
                    }
                ]
            ]
        }
    ],
    'master-of-business-administration-mba': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Master of Business Administration (MBA)'
                    },
                    {
                        type: 'text',
                        content:
                            'This MBA programme is designed for professionals aiming to enhance their leadership, strategic thinking, and management skills in a global business context. The course covers key areas such as finance, marketing, operations, human resources, and strategic management, equipping students to make informed decisions and lead organizations effectively. Through case studies, practical projects, and interactive learning, students develop the ability to solve complex business challenges and drive organizational growth.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 1 year (Full-time) or 2 years (Part-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'text',
                        content:
                            '- **Strategic Management:** Developing advanced strategies for organizational success.\n- **Financial Management:** Understanding financial decision-making and resource allocation.\n- **Marketing Management:** Approaches to global marketing and brand management.\n- **Leadership and Organisational Behaviour:** Enhancing leadership capabilities and team management.\n- **Operations Management:** Techniques to optimize processes and resources.\n- **Research Methods for Business:** Developing analytical and research skills for evidence-based decisions.\n- **MBA Major Project:** Applying knowledge to solve real-world business problems through research or consultancy projects.'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- A bachelor’s degree or equivalent professional qualification.\n- Relevant work experience may be considered an advantage.\n- English language proficiency (IELTS 6.5 overall, minimum 6.0 per component) or equivalent.'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates of this MBA programme are equipped to take on senior management roles, consultancy positions, or entrepreneurial ventures. The programme provides practical and strategic skills to excel in leadership and decision-making positions across various industries.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nGraduates often pursue roles such as:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Business Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Management Consultant'
                    },
                    {
                        type: 'chip',
                        text: 'Operations Director'
                    },
                    {
                        type: 'chip',
                        text: 'Strategic Marketing Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Entrepreneur / Business Founder'
                    },
                    {
                        type: 'chip',
                        text: 'Corporate Strategy Analyst'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates develop the expertise to lead organizations, manage teams, implement strategic initiatives, and drive sustainable business growth across multiple sectors.'
                    }
                ]
            ]
        }
    ],
    'msc-international-project-management': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'MSc International Project Management'
                    },
                    {
                        type: 'text',
                        content:
                            'This programme is designed to equip professionals with advanced project leadership capabilities, preparing them to lead successfully in dynamic global environments. Through a curriculum that emphasizes practical application, you’ll gain expertise in strategic planning, innovative delivery methods, stakeholder coordination, and navigating cultural complexities across varied project contexts—from infrastructure and public sector initiatives to private sector and not-for-profit ventures.\n\nThe course is crafted by a team of multidisciplinary academics to reflect real-world demands, with a clear emphasis on agility, measurable outcomes, and transformational leadership. With APM accreditation, this degree ensures alignment with industry standards and provides a competitive advantage in global career markets.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: '**Duration:** 1 year (Full-time) or 2 years (Part-time)'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'text',
                        content:
                            'The programme consists of six focused and industry-relevant modules:\n\n- Postgraduate Study Skills, Research Methods and Ethics\n- Principles of International Project Management\n- Cross-Cultural Leadership and Human Capital Management\n- Project Logistics and Delivery Management\n- International Project Management Execution\n- Postgraduate Integrative Project'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- A UK Bachelor’s degree at 2:2 or above, or an international equivalent, plus relevant professional experience\n- English language proficiency (e.g., IELTS 6.5 overall, with at least 5.5 in each component), if applicable'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'This master’s programme provides the practical leadership and strategic management skills essential for navigating complex, cross-functional projects. ARU London’s strong industry links and employability support—including guest speakers, enterprise-focused sessions, and alumni networking—enhance your readiness to take on high-impact roles in diverse sectors.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nPotential career paths upon completion include:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'International Project Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Change & Transformation Lead'
                    },
                    {
                        type: 'chip',
                        text: 'Strategic Project Consultant'
                    },
                    {
                        type: 'chip',
                        text: 'Programme Director'
                    },
                    {
                        type: 'chip',
                        text: 'Global Project Coordinator'
                    },
                    {
                        type: 'chip',
                        text: 'IT Project Coordinator'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates may also pursue further academic advancement through professional qualifications (such as APM membership, Prince2, Agile certifications) or enter doctoral-level research in project management, organisational studies, or business strategy.'
                    }
                ]
            ]
        }
    ],
    'tourism-and-events-management-fda': [
        {
            label: 'About',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Tourism and Events Management (FdA)'
                    },
                    {
                        type: 'text',
                        content:
                            'This two-year Foundation Degree offers essential grounding in the fast-growing tourism and events industry, covering the first two years of a full Honours degree, with the option to complete a third-year top-up to earn a full BA (Hons). Throughout the course, you will build critical awareness of key industry issues and their practical management.'
                    },
                    {
                        type: 'text',
                        content:
                            '- You will attend guest lectures from industry professionals, gaining firsthand insights and valuable networking opportunities.\n- The programme emphasizes the development of critical thinking, independent learning, and transferable skills—such as research, communication, and analysis—that are highly valued in the workplace.\n- You will engage in work-based learning, applying theory to practice in real settings, and benefit from flexible assessment options aligned with your preferred learning style.'
                    }
                ]
            ]
        },
        {
            label: 'Quick facts',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Academic Journey'
                    },
                    {
                        type: 'text',
                        content: 'Duration: 2 years (Full-time)'
                    },
                    {
                        type: 'text',
                        content:
                            'Progression: You can proceed to a third-year “top-up” to achieve a BA (Hons) qualification'
                    }
                ]
            ]
        },
        {
            label: 'Modules',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Inside the Learning Segments'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 1',
                        content:
                            '- Academic and Employability Skills (30 credits)\n- The Role of Marketing in Tourism and Events Management (30 credits)\n- Leading and Managing Tourism and Events Organisations (30 credits)\n- Legal Issues in Tourism and Events Organisations (30 credits)'
                    },
                    {
                        type: 'accordion',
                        title: 'Year 2',
                        content:
                            '- Tourism Trends and Practices (30 credits)\n- Work-Based Learning (30 credits)\n- Exploring MICE: Meetings, Incentives, Conferences and Exhibitions (30 credits)\n- Environmental Issues in Hospitality and Events (30 credits)'
                    }
                ]
            ]
        },
        {
            label: 'Entry Requirements',
            sections: [
                [
                    {
                        type: 'text',
                        content:
                            '- UCAS Tariff: Minimum of 56 points from acceptable Level 3 qualifications\n- GCSE Requirements: Grade C (or Grade 4) or Level 2 equivalent in English and Maths\n- English Language: IELTS 6.0 overall, with a minimum of 5.5 in each component for non-native speakers'
                    }
                ]
            ]
        },
        {
            label: 'Careers',
            sections: [
                [
                    {
                        type: 'heading',
                        text: 'Discover Your Career Direction'
                    },
                    {
                        type: 'text',
                        content:
                            'Graduates are well-prepared for a range of roles in tourism and events, acquiring industry-relevant skills and insights. You’ll benefit from practical experiences, support from guest industry speakers, and connections through university networks. The programme’s real-world relevance is reinforced by its high national ranking in student experience and teaching quality.'
                    },
                    {
                        type: 'text',
                        content: '**Career routes**\nPotential career paths upon completion include:'
                    }
                ],
                [
                    {
                        type: 'chip',
                        text: 'Tourism Officer'
                    },
                    {
                        type: 'chip',
                        text: 'Events Coordinator or Manager'
                    },
                    {
                        type: 'chip',
                        text: 'Marketing Assistant in Hospitality or Events Sectors'
                    },
                    {
                        type: 'chip',
                        text: 'MICE (Meetings, Incentives, Conferences, Exhibitions) Specialist'
                    },
                    {
                        type: 'chip',
                        text: 'Destination or Venue Operations Assistant'
                    },
                    {
                        type: 'text',
                        content:
                            'The course also provides a clear progression route toward a BA (Hons) in International Tourism & Hospitality Management (top-up), further enhancing your qualifications and career prospects.'
                    }
                ]
            ]
        }
    ]
};

/** Live course pages that use a banner photo other than the shared one. */
const liveHeroImages: Readonly<Record<string, ImageAsset>> = {
    'llm-international-business-law': {
        src: '/images/courses/course-hero-llm.webp',
        alt: 'Scales of justice'
    }
};

export const courses: ReadonlyArray<Course> = courseList.map((course) => ({
    ...course,
    tabs: course.tabs ?? liveCourseTabs[course.slug],
    heroImage: course.heroImage ?? liveHeroImages[course.slug]
}));

/** Copy for the Home courses grid. */
export const featuredCoursesSection = {
    intro: 'Explore courses from Business to Science and Arts. Choose what inspires you and start your UK journey.',
    cardCta: 'More Details',
    cta: { label: 'Explore Subjects', href: '/courses' }
} as const;

/** Copy for the Courses listing page. */
export const coursesPage = {
    hero: {
        title: 'Courses',
        image: { src: '/images/courses/hero-campus.webp', alt: 'UK University Campus' }
    },
    intro: {
        eyebrow: 'Explore Subjects',
        title: 'Discover Courses That Match Your Interests',
        description:
            'Browse our range of subjects and discover what excites you most. Explore courses tailored to your interests and career goals.'
    },
    searchPlaceholder: 'Search Courses...',
    searchLabel: 'Search Courses',
    searchButtonLabel: 'Search Button',
    emptyState: 'No courses match your search.',
    sidebar: {
        contactTitle: 'Contact Details:',
        phones: [
            { display: '+442071836569', href: 'tel:+442071836569' },
            { display: '+442071836855', href: 'tel:+442071836855' }
        ],
        hoursTitle: 'Business Hours',
        hours: ['9:00am to 6pm (GMT)', 'Monday to Sunday'],
        cta: { label: 'Contact us', href: '/contact' }
    }
} as const;

/** Copy for the course detail template (live `/course/<slug>/` pages). */
export const courseDetailPage = {
    hero: {
        image: { src: '/images/courses/course-hero.webp', alt: 'Students in a meeting room' }
    },
    /** Fallback tab labels/headings for courses without live tab content (same wording as the live pages). */
    fallbackTabs: {
        about: 'About',
        quickFacts: 'Quick facts',
        quickFactsTitle: 'Academic Journey',
        durationLabel: 'Duration'
    },
    interested: {
        title: 'Interested in this course?',
        description:
            'We’re here to help you take the next step in your educational journey. Contact us for more information or to apply for this course.'
    },
    applyCta: { label: 'Apply Now', href: '/contact' },
    contactCta: { label: 'Contact us', href: '/contact' }
} as const;

/** Course finder copy (new key so the CMS `coursesPage` section keeps its shape). */
export const coursesExplorer = {
    eyebrow: 'Course finder',
    title: 'Find the UK University Course That Fits Your Goals',
    description:
        'Browse undergraduate degrees, foundation years and HNDs at UK universities, then talk it through with an adviser for free.',
    quickLinksLabel: 'Popular subjects',
    facts: {
        courses: 'courses to compare',
        subjects: 'subject areas',
        advice: 'Free one-to-one advice'
    },
    adviserCta: { label: 'Talk to an adviser', href: '/contact' },
    browseCta: { label: 'Browse subject areas', href: '#directory' },
    showcase: {
        since: 'Established in 2017',
        sinceText: 'London advisers guiding students into UK universities.'
    },
    trust: ['Free university guidance', 'One-to-one counselling', 'Multilingual advisers'],
    directoryEyebrow: 'Course directory',
    directoryTitle: 'All Subject Areas',
    directoryIntro: 'Filter by subject, study level or keyword to find the right course for your goals.',
    featuredLabel: 'Featured',
    promo: {
        eyebrow: 'Most popular subject',
        cta: 'Explore {subject}',
        text: '{count} courses at UK universities, from foundation and HND level to full degrees.'
    },
    pathway: {
        eyebrow: 'Study pathway',
        title: 'Your Route From Foundation to Degree and Beyond',
        intro: 'Wherever you start, there is a next step. Our advisers help you plan the whole route.',
        steps: [
            {
                stage: 'Starting point',
                title: 'Foundation & Pathway Courses',
                text: 'Build the academic skills and entry requirements you need before a full degree.'
            },
            {
                stage: 'Core study',
                title: 'Undergraduate Degrees & HNDs',
                text: 'Study a BA, BSc, FdA or HND in your chosen subject at a UK university.'
            },
            {
                stage: 'Next level',
                title: 'Top-Up & Postgraduate Study',
                text: 'Top up to a full honours degree or move on to postgraduate study.'
            }
        ]
    },
    helpSection: {
        eyebrow: 'Free admissions guidance',
        title: 'Need Help Choosing the Right Course?',
        text: 'Talk to our London advisers about entry requirements, start dates and which course fits your goals.',
        primary: { label: 'Book a free consultation', href: '/contact' },
        secondary: { label: 'About LLC', href: '/about-us' },
        deskLabel: 'Admissions team',
        checklist: ['One-to-one course matching', 'Entry requirement checks', 'Application and document support']
    },
    filters: {
        subjects: 'Subject',
        levels: 'Study level',
        sort: 'Sort by',
        allSubjects: 'All subjects',
        allLevels: 'All levels',
        featured: 'Recommended',
        az: 'A to Z',
        clear: 'Clear all'
    },
    help: {
        title: 'Not sure which course to pick?',
        text: 'Our advisers compare options with you, one to one and free of charge.',
        cta: { label: 'Book a free consultation', href: '/contact' }
    },
    cardCta: 'View course',
    emptyTitle: 'No courses match those filters',
    emptyText: 'Try a broader search, or clear the filters to see every course.'
};

/** Redesigned course page copy (new key so the CMS `courseDetailPage` section keeps its shape). */
export const courseDetailLayout = {
    exploreLabel: 'Explore the course',
    navNote: 'Free one-to-one guidance on every application',
    factsTitle: 'Key course facts',
    advice: { label: 'Book 1-to-1 advice', href: '/contact' },
    helpTitle: 'Questions about this course?',
    helpText: 'Ask our London admissions team about entry requirements, start dates and how to apply.',
    otherTitle: 'Explore other subjects',
    currentLabel: 'Current',
    allCourses: 'View all courses',
    relatedTitle: 'You may also like'
};
