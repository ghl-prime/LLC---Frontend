import Image from 'next/image';

import { Heading, Text } from '@/components/shared/typography';
import type { ContactCardContent, ContactCardIcon, ContactCardLine } from '@/content/contact';
import { reachOut as reachOutFallback, sharedImages } from '@/content/shared';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

/** Font Awesome glyphs used by the live card, as [viewBox width, path]. */
const GLYPHS: Record<ContactCardIcon, readonly [number, string]> = {
    phone: [
        512,
        'M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z'
    ],
    whatsapp: [
        448,
        'M224 122.8c-72.7 0-131.8 59.1-131.9 131.8 0 24.9 7 49.2 20.2 70.1l3.1 5-13.3 48.6 49.9-13.1 4.8 2.9c20.2 12 43.4 18.4 67.1 18.4h.1c72.6 0 133.3-59.1 133.3-131.8 0-35.2-15.2-68.3-40.1-93.2-25-25-58-38.7-93.2-38.7zm77.5 188.4c-3.3 9.3-19.1 17.7-26.7 18.8-12.6 1.9-22.4.9-47.5-9.9-39.7-17.2-65.7-57.2-67.7-59.8-2-2.6-16.2-21.5-16.2-41s10.2-29.1 13.9-33.1c3.6-4 7.9-5 10.6-5 2.6 0 5.3 0 7.6.1 2.4.1 5.7-.9 8.9 6.8 3.3 7.9 11.2 27.4 12.2 29.4s1.7 4.3.3 6.9c-7.6 15.2-15.7 14.6-11.6 21.6 15.3 26.3 30.6 35.4 53.9 47.1 4 2 6.3 1.7 8.6-1 2.3-2.6 9.9-11.6 12.5-15.5 2.6-4 5.3-3.3 8.9-2 3.6 1.3 23.1 10.9 27.1 12.9s6.6 3 7.6 4.6c.9 1.9.9 9.9-2.4 19.1zM400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zM223.9 413.2c-26.6 0-52.7-6.7-75.8-19.3L64 416l22.5-82.2c-13.9-24-21.2-51.3-21.2-79.3C65.4 167.1 136.5 96 223.9 96c42.4 0 82.2 16.5 112.2 46.5 29.9 30 47.9 69.8 47.9 112.2 0 87.4-72.7 158.5-160.1 158.5z'
    ],
    mail: [
        512,
        'M464 64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm0 48v40.805c-22.422 18.259-58.168 46.651-134.587 106.49-16.841 13.247-50.201 45.072-73.413 44.701-23.208.375-56.579-31.459-73.413-44.701C106.18 199.465 70.425 171.067 48 152.805V112h416zM48 400V214.398c22.914 18.251 55.409 43.862 104.938 82.646 21.857 17.205 60.134 55.186 103.062 54.955 42.717.231 80.509-37.199 103.053-54.947 49.528-38.783 82.032-64.401 104.947-82.653V400H48z'
    ],
    clock: [
        512,
        'M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z'
    ],
    calendar: [
        448,
        'M400 64h-48V12c0-6.6-5.4-12-12-12h-40c-6.6 0-12 5.4-12 12v52H160V12c0-6.6-5.4-12-12-12h-40c-6.6 0-12 5.4-12 12v52H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V160h352v298c0 3.3-2.7 6-6 6z'
    ]
};

function Glyph({ icon }: { icon: ContactCardIcon }) {
    const [width, path] = GLYPHS[icon];
    return (
        <svg
            viewBox={`0 0 ${width} 512`}
            className='size-3.5 shrink-0 fill-current'
            aria-hidden='true'
            focusable='false'>
            <path d={path} />
        </svg>
    );
}

function Line({ line, textClass }: { line: ContactCardLine; textClass: string }) {
    const content = (
        <>
            <Glyph icon={line.icon} />
            <span className={cn('break-all', textClass)}>{line.label}</span>
        </>
    );
    const classes = 'flex items-center gap-[9px] text-surface-alt';
    return line.href ? (
        <a
            href={line.href}
            {...(line.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={cn(classes, 'transition-colors duration-150 hover:text-white')}>
            {content}
        </a>
    ) : (
        <div className={classes}>{content}</div>
    );
}

const divider = <hr className='w-3/4 border-0 border-t border-white' />;

interface ContactInfoCardProps extends ContactCardContent {
    className?: string;
}

/**
 * Live navy "Contact Details / Business Hours / Reach Out" card (Career + Contact): the students photo under a
 * 90% navy overlay, 10px radius, white hairline dividers at 75% width.
 */
export async function ContactInfoCard({ detailsTitle, details, hoursTitle, hours, className }: ContactInfoCardProps) {
    const reachOut = await getPageSection('shared', 'reachOut', reachOutFallback);
    return (
        <aside
            className={cn(
                'relative isolate flex flex-col overflow-hidden rounded-[10px] bg-navy p-2.5 text-white lg:min-h-[433px]',
                className
            )}>
            <Image
                src={sharedImages.contactCardBackdrop.src}
                alt=''
                aria-hidden='true'
                fill
                sizes='(min-width: 1024px) 342px, 100vw'
                className='-z-10 object-cover'
            />
            <div className='absolute inset-0 -z-10 bg-navy/90' aria-hidden='true' />

            <Heading as='h2' variant='h4' tone='white' className='font-medium'>
                {detailsTitle}
            </Heading>
            <ul className='mt-3 flex flex-col gap-2.5'>
                {details.map((line) => (
                    <li key={line.href ?? line.label}>
                        <Line line={line} textClass='type-label' />
                    </li>
                ))}
            </ul>
            <div className='mt-5'>{divider}</div>

            <Heading as='h2' variant='h4' tone='white' className='mt-[7px] font-medium'>
                {hoursTitle}
            </Heading>
            <ul className='mt-3 flex flex-col'>
                {hours.map((line) => (
                    <li key={line.label}>
                        <Line line={line} textClass='type-body' />
                    </li>
                ))}
            </ul>
            <div className='mt-[30px]'>{divider}</div>

            <Heading as='h2' variant='h4' tone='white' className='mt-[29px] font-medium'>
                {reachOut.title}
            </Heading>
            <Text variant='small' tone='inherit' className='mt-[25px] text-surface-alt'>
                {reachOut.text}
            </Text>
        </aside>
    );
}
