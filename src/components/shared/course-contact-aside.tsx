import type { ReactNode, SVGProps } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { Heading, Text } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { coursesPage as coursesPageFallback } from '@/content/courses';
import { reachOut as reachOutFallback, sharedImages } from '@/content/shared';
import { getPageSection, getSiteConfig } from '@/lib/api';
import { cn } from '@/lib/utils';

/* Font Awesome glyphs used by the live sidebar (phone-alt, whatsapp-square, far envelope/clock/calendar). */
type GlyphProps = SVGProps<SVGSVGElement>;

function PhoneGlyph(props: GlyphProps) {
    return (
        <svg viewBox='0 0 512 512' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z' />
        </svg>
    );
}

function WhatsappGlyph(props: GlyphProps) {
    return (
        <svg viewBox='0 0 448 512' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M224 122.8c-72.7 0-131.8 59.1-131.9 131.8 0 24.9 7 49.2 20.2 70.1l3.1 5-13.3 48.6 49.9-13.1 4.8 2.9c20.2 12 43.4 18.4 67.1 18.4h.1c72.6 0 133.3-59.1 133.3-131.8 0-35.2-15.2-68.3-40.1-93.2-25-25-58-38.7-93.2-38.7zm77.5 188.4c-3.3 9.3-19.1 17.7-26.7 18.8-12.6 1.9-22.4.9-47.5-9.9-39.7-17.2-65.7-57.2-67.7-59.8-2-2.6-16.2-21.5-16.2-41s10.2-29.1 13.9-33.1c3.6-4 7.9-5 10.6-5 2.6 0 5.3 0 7.6.1 2.4.1 5.7-.9 8.9 6.8 3.3 7.9 11.2 27.4 12.2 29.4s1.7 4.3.3 6.9c-7.6 15.2-15.7 14.6-11.6 21.6 15.3 26.3 30.6 35.4 53.9 47.1 4 2 6.3 1.7 8.6-1 2.3-2.6 9.9-11.6 12.5-15.5 2.6-4 5.3-3.3 8.9-2 3.6 1.3 23.1 10.9 27.1 12.9s6.6 3 7.6 4.6c.9 1.9.9 9.9-2.4 19.1zM400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zM223.9 413.2c-26.6 0-52.7-6.7-75.8-19.3L64 416l22.5-82.2c-13.9-24-21.2-51.3-21.2-79.3C65.4 167.1 136.5 96 223.9 96c42.4 0 82.2 16.5 112.2 46.5 29.9 30 47.9 69.8 47.9 112.2 0 87.4-72.7 158.5-160.1 158.5z' />
        </svg>
    );
}

function EnvelopeGlyph(props: GlyphProps) {
    return (
        <svg viewBox='0 0 512 512' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M464 64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm0 48v40.805c-22.422 18.259-58.168 46.651-134.587 106.49-16.841 13.247-50.201 45.072-73.413 44.701-23.208.375-56.579-31.459-73.413-44.701C106.18 199.465 70.425 171.067 48 152.805V112h416zM48 400V214.398c22.914 18.251 55.409 43.862 104.938 82.646 21.857 17.205 60.134 55.186 103.062 54.955 42.717.231 80.509-37.199 103.053-54.947 49.528-38.783 82.032-64.401 104.947-82.653V400H48z' />
        </svg>
    );
}

function ClockGlyph(props: GlyphProps) {
    return (
        <svg viewBox='0 0 512 512' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z' />
        </svg>
    );
}

function CalendarGlyph(props: GlyphProps) {
    return (
        <svg viewBox='0 0 448 512' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M400 64h-48V12c0-6.6-5.4-12-12-12h-40c-6.6 0-12 5.4-12 12v52H160V12c0-6.6-5.4-12-12-12h-40c-6.6 0-12 5.4-12 12v52H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V160h352v298c0 3.3-2.7 6-6 6z' />
        </svg>
    );
}

function Row({ icon, children }: { icon: ReactNode; children: ReactNode }) {
    return (
        <span className='flex items-center'>
            <span className='flex w-[18px] shrink-0 items-center'>{icon}</span>
            <span className='pl-[5px]'>{children}</span>
        </span>
    );
}

const iconClass = 'size-3.5 text-white';
const divider = <hr className='w-3/4 border-0 border-t border-white' />;

interface CourseContactAsideProps {
    /** `listing` = Courses page sidebar (SF Pro button); `detail` = course page sidebar (Poppins button). */
    variant?: 'listing' | 'detail';
    className?: string;
}

/**
 * Live navy sidebar card of the Courses page and the course template: students photo under a 90% navy overlay,
 * "Contact Details / Business Hours / Reach Out" with 75%-wide white hairline dividers and a coral "Contact us 🡢".
 */
export async function CourseContactAside({ variant = 'listing', className }: CourseContactAsideProps) {
    const [site, coursesPage, reachOut] = await Promise.all([
        getSiteConfig(),
        getPageSection('courses', 'coursesPage', coursesPageFallback),
        getPageSection('shared', 'reachOut', reachOutFallback)
    ]);
    const { sidebar } = coursesPage;
    return (
        <aside
            className={cn(
                'relative isolate flex flex-col items-start overflow-hidden rounded-[10px] bg-navy p-2.5 text-white',
                className
            )}>
            <Image
                src={sharedImages.contactCardBackdrop.src}
                alt=''
                aria-hidden='true'
                fill
                sizes='(min-width: 768px) 348px, 100vw'
                className='-z-10 object-cover'
            />
            <div className='absolute inset-0 -z-10 bg-navy/90' aria-hidden='true' />

            <Heading as='h2' variant='h4' tone='white' className='font-medium'>
                {sidebar.contactTitle}
            </Heading>
            <ul className='flex flex-col pt-3 pb-[18px] type-small font-poppins text-surface-alt'>
                <li>
                    <a href={site.phone.href} className='hover:text-white'>
                        <Row icon={<PhoneGlyph className={iconClass} />}>{site.phone.display}</Row>
                    </a>
                </li>
                <li>
                    <a href={site.whatsapp.href} target='_blank' rel='noopener noreferrer' className='hover:text-white'>
                        <Row icon={<WhatsappGlyph className={iconClass} />}>{site.whatsapp.display}</Row>
                    </a>
                </li>
                <li>
                    <a href={`mailto:${site.email}`} className='break-all hover:text-white'>
                        <Row icon={<EnvelopeGlyph className={iconClass} />}>{site.email}</Row>
                    </a>
                </li>
            </ul>
            {divider}

            <Heading as='h2' variant='h4' tone='white' className='pt-[9px] font-medium'>
                {sidebar.hoursTitle}
            </Heading>
            <ul className='flex flex-col pt-3 type-body text-surface-alt'>
                <li>
                    <Row icon={<ClockGlyph className={iconClass} />}>{site.businessHours[0] ?? sidebar.hours[0]}</Row>
                </li>
                <li>
                    <Row icon={<CalendarGlyph className={iconClass} />}>
                        {site.businessHours[1] ?? sidebar.hours[1]}
                    </Row>
                </li>
            </ul>
            <div className='w-full py-[29px]'>{divider}</div>

            <Heading as='h2' variant='h4' tone='white' className='font-medium'>
                {reachOut.title}
            </Heading>
            <Text variant='small' tone='inherit' className='mt-[25px] text-surface-alt'>
                {reachOut.text}
            </Text>
            <Button
                asChild
                size='lg'
                variant='primaryOnDark'
                className={cn(
                    'mt-[25px] h-10 gap-1 rounded-md',
                    variant === 'detail' ? 'type-nav leading-4' : 'font-semibold'
                )}>
                <Link href={sidebar.cta.href}>
                    {sidebar.cta.label}
                    <ArrowRight className='size-4' strokeWidth={2.5} aria-hidden='true' />
                </Link>
            </Button>
        </aside>
    );
}
