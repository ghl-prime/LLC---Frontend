/**
 * Legal pages (Privacy Policy, Cookies Policy, Legal Disclaimer). The text is LLC's own and is kept verbatim from
 * the live site (londonlanguageclub.co.uk), structured as typed blocks instead of raw HTML.
 */

/** One run of inline text. Plain strings are shorthand for `{ text }`. */
export type LegalInlineRun = {
    text: string;
    bold?: boolean;
    /** Internal paths render as `next/link`, `mailto:`/`tel:`/external URLs as plain anchors. */
    href?: string;
    /** The live Cookies page shrinks one list item to 16px; kept so the clone matches. */
    compact?: boolean;
};
export type LegalInline = string | LegalInlineRun;
/** A line is a run of inline content; consecutive lines of a paragraph are separated by a line break. */
export type LegalLine = string | LegalInline[];

export type LegalBlock =
    | { type: 'heading'; level: 2 | 3; text: string; joinPrev?: boolean }
    | { type: 'paragraph'; lines: LegalLine[]; joinPrev?: boolean }
    /** `bullets` = "• " prefixed lines as on the Privacy page; `disc` = a native disc list as on the Cookies page. */
    | { type: 'list'; marker: 'bullets' | 'disc'; items: LegalLine[]; joinPrev?: boolean }
    | { type: 'table'; head: string[]; rows: string[][]; joinPrev?: boolean }
    /** The live Cookies page embeds the Privacy Policy as a WordPress link card (quoted link). */
    | { type: 'embed'; label: string; href: string; joinPrev?: boolean };

export interface LegalDocumentContent {
    metadata: { title: string; description: string };
    /** Page title. `hidden` = not shown on the live page (rendered screen-reader only for the document outline). */
    title: string;
    titleStyle: 'hidden' | 'medium' | 'large';
    bodySize: 'compact' | 'comfortable';
    blocks: LegalBlock[];
}

const b = (text: string): LegalInlineRun => ({ text, bold: true });
const h2 = (text: string): LegalBlock => ({ type: 'heading', level: 2, text });
const h3 = (text: string): LegalBlock => ({ type: 'heading', level: 3, text });
const p = (...lines: LegalLine[]): LegalBlock => ({ type: 'paragraph', lines });
const bullets = (...items: LegalLine[]): LegalBlock => ({ type: 'list', marker: 'bullets', items });
const disc = (...items: LegalLine[]): LegalBlock => ({ type: 'list', marker: 'disc', items });
const table = (head: string[], rows: string[][]): LegalBlock => ({ type: 'table', head, rows });
const embed = (label: string, href: string): LegalBlock => ({ type: 'embed', label, href });
/** Marks a block as continuing the previous one (no paragraph gap), like a `<br>` inside the live paragraph. */
const join = (block: LegalBlock): LegalBlock => ({ ...block, joinPrev: true });

const privacyPolicyBlocks: LegalBlock[] = [
    p(
        [b('London Language Club')],
        [b('Privacy Policy : Student Recruitment Support provider')],
        [b('Effective Date:'), ' 17.02.2026'],
        [b('Version:'), ' 2.0']
    ),
    h2('1. Introduction'),
    join(
        p(
            'London Language Club (“LLC”, “we”, “our”, “us”) is an Education Consultancy Firm providing student recruitment and academic placement support within the United Kingdom.'
        )
    ),
    p('We support individuals who hold:'),
    join(
        bullets(
            'Pre-settled status',
            'Settled status',
            'Indefinite Leave to Remain (ILR)',
            'British citizenship',
            'Recognised refugee status'
        )
    ),
    p('And other categories of students who are eligible for UK Student Finance', 'London Language Club:'),
    join(
        bullets(
            'Does not provide visa advisory services',
            'Does not guarantee Student Finance eligibility',
            'Does not guarantee admission to any institution'
        )
    ),
    p(
        'All admissions decisions are made solely by the relevant partner institutions in accordance with their own admissions procedures.'
    ),
    p('This Privacy Policy explains how we collect, use, share, retain, and protect personal data in accordance with:'),
    join(
        bullets(
            'UK General Data Protection Regulation (UK GDPR)',
            'Data Protection Act 2018',
            'ICO transparency requirements',
            'Privacy and Electronic Communications Regulations (PECR)'
        )
    ),
    h2('2. Identity and Contact Details of the Data Controller'),
    join(p('The Data Controller is:')),
    p([b('London Language Club')]),
    p(
        'Registered Office: [ 20 Wythenshawe Road, Dagenham, England, RM10 7PL ]',
        'Business Address: G21, ExpressWay, 1 Dock Rd, London E16 1AH, United Kingdom',
        'Telephone: +44 20 7183 6569',
        'Email: info@londonlanguageclub.co.uk'
    ),
    p(
        'We do not appoint a Data Protection Officer (DPO), as we are not legally required to do so. All data protection enquiries should be directed to the contact details above.'
    ),
    h2('3. Categories of Personal Data Collected'),
    join(p('We may collect and process the following categories of personal data:')),
    h3('3.1 Identity and Contact Data'),
    join(
        bullets('Full name', 'Date of birth', 'Nationality', 'Residential address', 'Email address', 'Telephone number')
    ),
    h3('3.2 Residency Status Documentation (Eligibility Validation Only)'),
    join(p('To assess suitability for UK academic programmes, we may review documentation confirming:')),
    join(
        bullets(
            'Pre-settled or settled status',
            'Indefinite Leave to Remain',
            'British citizenship',
            'Recognised refugee status',
            'Other relevant criteria that define eligibility for Home Fee status and statutory student support (Student Finance) in the United Kingdom'
        )
    ),
    p([b('This information is used solely to validate eligibility for institutional application purposes.')]),
    h3('3.3 Academic Data'),
    join(
        bullets(
            'Educational history',
            'Academic transcripts',
            'Certificates',
            'English language proficiency evidence',
            'Personal statement',
            'Curriculum vitae',
            'References (if provided)'
        )
    ),
    h3('3.4 Special Category Data (Where Applicable)'),
    p('Where strictly necessary, we may process:'),
    join(bullets('Information relating to disabilities', 'Information relevant to reasonable adjustments')),
    p([
        b(
            'Such data is processed under Article 9 UK GDPR with explicit consent or substantial public interest grounds.'
        )
    ]),
    h3('3.5 Technical Data'),
    join(bullets('IP address', 'Device information', 'Cookies and usage data')),
    h2('4. How We Collect Personal Data'),
    p('We collect personal data:'),
    join(
        bullets(
            'Directly from you via enquiry forms, consultations, or application processes',
            'From referees (where you provide details)',
            'From partner institutions (where relevant)',
            'Automatically via cookies when you visit our website'
        )
    ),
    h2('5. Purposes of Processing and Lawful Basis'),
    join(p('We process personal data for the following purposes:')),
    table(
        ['Purpose', 'Lawful Basis'],
        [
            ['Providing student recruitment support', 'Article 6(1)(b) – Contract'],
            ['Submitting applications to institutions', 'Contract'],
            ['Assessing course suitability', 'Legitimate interests'],
            ['Validating residency status for application purposes', 'Legitimate interests'],
            ['Maintaining records for compliance', 'Legitimate interests / Legal obligation'],
            ['Responding to enquiries', 'Legitimate interests'],
            ['Marketing communications', 'Consent']
        ]
    ),
    p('Where special category data is processed, the lawful basis includes:'),
    join(
        bullets(
            'Article 9(2)(a) – Explicit consent',
            'Article 9(2)(g) – Substantial public interest (equality and accessibility)'
        )
    ),
    h2('6. Legitimate Interests'),
    join(p('Where we rely on legitimate interests, these include:')),
    join(
        bullets(
            'Ensuring accurate and efficient academic placement',
            'Verifying applicant eligibility for UK institutional requirements',
            'Maintaining appropriate administrative records',
            'Preventing fraud or misuse'
        )
    ),
    p([b('We ensure that such interests do not override your fundamental rights and freedoms.')]),
    h2('7. Whether Provision of Data Is Mandatory'),
    join(p('Provision of certain personal data is necessary to:')),
    join(
        bullets(
            'Submit applications to partner institutions',
            'Assess course suitability',
            'Verify eligibility for UK-based programmes'
        )
    ),
    join(
        p([
            b(
                'Failure to provide required information may result in our inability to provide recruitment support services.'
            )
        ])
    ),
    h2('8. Recipients of Personal Data'),
    join(p('We may share personal data with:')),
    join(
        bullets(
            'UK universities and higher education institutions',
            'Further education colleges',
            'Examination boards (where applicable)',
            'IT hosting and document management providers',
            'Legal or regulatory authorities where required'
        )
    ),
    p('We share only information necessary for the relevant purpose.'),
    h2('9. International Transfers'),
    join(
        p(
            'Our services focus on UK-based recruitment. Where personal data is processed outside the UK (e.g., cloud storage providers), appropriate safeguards such as UK adequacy regulations or Standard Contractual Clauses are implemented.'
        )
    ),
    h2('10. Data Retention'),
    join(p('We retain personal data only for as long as necessary:')),
    join(
        bullets(
            'Recruitment files: up to 6 years',
            'Enquiries: up to 2 years',
            'Marketing data: until consent withdrawn'
        )
    ),
    p([b('Data may be retained longer where required by law.')]),
    h2('11. Safeguarding and Under-18 Data Processing'),
    join(p('Where we provide recruitment support to individuals under 18 years of age:')),
    join(
        bullets(
            'Parental or guardian consent will be obtained where required',
            'Processing is limited strictly to academic placement purposes',
            'Enhanced confidentiality measures are applied',
            'Records are securely stored and access restricted'
        )
    ),
    p([b('Processing is carried out based on contractual necessity and, where required, parental consent.')]),
    h2('12. Your Data Protection Rights'),
    join(p('Under UK GDPR, you have the right to:')),
    join(
        bullets(
            'Access your personal data',
            'Rectify inaccurate data',
            'Request erasure',
            'Restrict processing',
            'Object to processing',
            'Data portability',
            'Withdraw consent (where applicable)'
        )
    ),
    p(
        [
            b('To exercise your rights, please contact: '),
            { text: 'info@londonlanguageclub.co.uk', bold: true, href: 'mailto:info@londonlanguageclub.co.uk' }
        ],
        [b('We will respond within one calendar month.')]
    ),
    h2('13. Automated Decision-Making'),
    join(
        p(
            'London Language Club does not undertake automated decision-making or profiling that produces legal or similarly significant effects. Admissions decisions are made solely by partner institutions.'
        )
    ),
    h2('14. Complaints'),
    join(
        p(
            'If you are dissatisfied with how we process your personal data, you may lodge a complaint with:',
            'Information Commissioner’s Office (ICO)',
            'Wycliffe House',
            'Water Lane, Wilmslow',
            'Cheshire SK9 5AF',
            'Website: https://ico.org.uk',
            'Helpline: 0303 123 1113'
        )
    ),
    p([b('We encourage you to contact us first to allow us to address your concerns.')]),
    h2('15. Updates to This Policy'),
    join(
        p(
            'This Privacy Policy may be updated periodically to reflect changes in legislation or operational practice. The latest version will always be published on our website.'
        )
    )
];

const cookiesPolicyBlocks: LegalBlock[] = [
    p([b('Last updated:'), ' 18 February 2026']),
    p(
        'This Cookie Policy explains how London Language Club (“we”, “us”, “our”) uses cookies and similar technologies when you visit our website:',
        'https://londonlanguageclub.co.uk/'
    ),
    p('This policy should be read alongside our Privacy Policy and Legal Disclaimer.'),
    h2('What Are Cookies'),
    p(
        'Cookies are small text files placed on your device (computer, smartphone, or tablet) when you visit a website. They help the website function properly, improve user experience, and provide information to the website owners.'
    ),
    p('Cookies may collect information such as:'),
    disc(
        'IP address',
        'Browser type',
        'Device information',
        [{ text: 'Pages visited', compact: true }],
        'Time spent on the website'
    ),
    p(
        'While cookies do not usually identify you directly by name, they may collect unique device and online identifiers that constitute personal data under the UK GDPR.'
    ),
    h2('How We Use Cookies'),
    p('We use cookies to:'),
    disc(
        'Ensure our website functions properly',
        'Improve website performance and usability',
        'Understand how visitors use our website',
        'Enhance your browsing experience',
        'Support our student guidance and consultancy services',
        'Maintain website security'
    ),
    p('Types of Cookies We Use'),
    join(h3('1. Strictly Necessary Cookies')),
    p('These cookies are essential for the website to function and cannot be switched off.'),
    p('They are used for:'),
    disc('Security', 'Page navigation', 'Form submissions'),
    p('Without these cookies, the website may not work properly.'),
    h3('2. Performance and Analytics Cookies'),
    p('These cookies help us understand how visitors interact with our website.'),
    p('They help us:'),
    disc('Measure website traffic', 'Improve website functionality', 'Identify popular pages'),
    p('Example:'),
    disc('Google Analytics (if used)'),
    h3('3. Functionality Cookies'),
    p('These cookies allow the website to remember your preferences.'),
    p('For example:'),
    disc('Language preferences', 'Form inputs'),
    h3('4. Marketing Cookies (if applicable)'),
    p('These cookies may be used to:'),
    disc('Deliver relevant advertisements', 'Track marketing performance'),
    p('We only use these cookies with your consent.'),
    h2('Your Cookie Choices'),
    p('When you visit our website, you can:'),
    disc('Accept all cookies', 'Reject non-essential cookies', 'Manage your cookie preferences'),
    p('You can also change or withdraw your consent at any time.'),
    h2('How to Control Cookies in Your Browser'),
    p('You can control and delete cookies through your browser settings.'),
    p('Here are links to help pages for common browsers:'),
    disc('Google Chrome', 'Mozilla Firefox', 'Microsoft Edge', 'Safari'),
    p([b('Please note'), ':']),
    p('Disabling cookies may affect website functionality.'),
    h2('Third-Party Cookies'),
    p('Some cookies may be set by third-party services such as:'),
    disc('Google Analytics', 'Embedded content', 'External tools'),
    p('These third parties have their own privacy policies.'),
    p('We do not control these cookies directly.'),
    h2('Data Protection and Privacy'),
    p('We use cookies in compliance with:'),
    disc('UK GDPR', 'Data Protection Act 2018', 'Information Commissioner’s Office (ICO) guidelines'),
    p('For more information, please read our Privacy Policy:'),
    embed('Privacy Policy', '/privacy-policy'),
    h2('Contact Us'),
    p('If you have any questions about our Cookie Policy, please contact:'),
    p('London Language Club', 'Website: https://londonlanguageclub.co.uk/'),
    p('Email: info@londonlanguageclub.co.uk')
];

const legalDisclaimerBlocks: LegalBlock[] = [
    p(
        'London Language Club (“LLC”) is an independent education consultancy providing student recruitment and academic placement support within the United Kingdom.'
    ),
    p('LLC is not a university, awarding body, funding authority, or immigration advisory service.'),
    p(
        'All admissions decisions are made solely by the relevant partner institutions in accordance with their academic and regulatory requirements. Submission of an application through LLC does not guarantee admission.'
    ),
    p(
        'Whilst reasonable care is taken to ensure the accuracy of information provided, LLC makes no representations or warranties regarding course availability, entry requirements, tuition fees, or institutional policies, which may change without notice.'
    ),
    p(
        'To the fullest extent permitted by law, LLC accepts no liability for admission decisions, funding decisions, institutional changes, or third-party actions.'
    ),
    p('This disclaimer shall be governed by the laws of England and Wales.')
];

export const privacyPolicy: LegalDocumentContent = {
    metadata: {
        title: 'Privacy Policy - LLC',
        description:
            'London Language ClubPrivacy Policy : Student Recruitment Support providerEffective Date: 17.02.2026Version: 2.0'
    },
    title: 'Privacy Policy',
    titleStyle: 'hidden',
    bodySize: 'compact',
    blocks: privacyPolicyBlocks
};

export const cookiesPolicy: LegalDocumentContent = {
    metadata: { title: 'Cookies Policy - LLC', description: 'Last updated: 18 February 2026' },
    title: 'Cookie Policy',
    titleStyle: 'medium',
    bodySize: 'comfortable',
    blocks: cookiesPolicyBlocks
};

export const legalDisclaimer: LegalDocumentContent = {
    metadata: {
        title: 'Legal Disclaimer - LLC',
        description:
            'London Language Club (“LLC”) is an independent education consultancy providing student recruitment and academic placement support within the United Kingdom.'
    },
    title: 'Legal Disclaimer',
    titleStyle: 'large',
    bodySize: 'comfortable',
    blocks: legalDisclaimerBlocks
};
