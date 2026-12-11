import Image from 'next/image';
import Link from 'next/link';

import {
    ArrowRight,
    Check,
    ChevronRight,
    Globe2,
    GraduationCap,
    Languages,
    type LucideIcon,
    Phone
} from 'lucide-react';

import { Container } from '@/components/layout/container';
import { CountUp, Marquee, Reveal, stagger } from '@/components/motion';
import { EyebrowPill, LlcCrest } from '@/components/shared/typography';
import {
    programmeAudience as audienceFallback,
    studentExperience as experienceFallback,
    programmeFacts as factsFallback,
    medicalHero as heroFallback,
    applicationJourney as journeyFallback,
    coreModules as modulesFallback,
    partnerSchools as partnersFallback,
    progressionPathways as pathwaysFallback,
    medicalReadyCta as readyFallback,
    entryRequirements as requirementsFallback,
    medicalStats as statsFallback,
    whyChooseMedical as whyFallback
} from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

import { JourneyTimeline } from './journey-timeline';

const SLUG = 'medical-foundation';

const h2 = 'mt-5 font-poppins text-[30px] leading-[1.15] font-semibold text-balance text-navy sm:text-[40px]';
const lead = 'mt-4 text-lg leading-relaxed text-pretty text-ink-muted';

/** Partner logo tickers: alternate directions and speeds so the rows never line up. */
const REQUIREMENT_ICONS: ReadonlyArray<LucideIcon> = [GraduationCap, Languages, Globe2];

function RequirementIcon({ index }: { index: number }) {
    const Icon = REQUIREMENT_ICONS[index % REQUIREMENT_ICONS.length];
    return <Icon className='size-5' aria-hidden='true' />;
}

const LOGO_ROWS: ReadonlyArray<{ direction: 'left' | 'right'; duration: number }> = [
    { direction: 'left', duration: 45 },
    { direction: 'right', duration: 52 }
];

function SvgIcon({ src, className = 'size-6' }: { src: string; className?: string }) {
    return <Image src={src} alt='' aria-hidden='true' width={28} height={28} className={className} />;
}

/** Photo hero with the programme facts and headline figures in a glass panel. */
export async function MedicalHero() {
    const [hero, stats, facts] = await Promise.all([
        getPageSection(SLUG, 'medicalHero', heroFallback),
        getPageSection(SLUG, 'medicalStats', statsFallback),
        getPageSection(SLUG, 'programmeFacts', factsFallback)
    ]);
    return (
        <section className='relative isolate overflow-hidden bg-navy text-white'>
            <div aria-hidden='true' className='absolute inset-0 -z-10'>
                <Image
                    src={hero.image.src}
                    alt=''
                    fill
                    priority
                    sizes='100vw'
                    className='animate-hero-settle object-cover object-[center_15%]'
                />
                <div className='absolute inset-0 bg-[linear-gradient(100deg,var(--color-navy)_10%,color-mix(in_oklab,var(--color-navy)_85%,transparent)_50%,color-mix(in_oklab,var(--color-navy)_45%,transparent)_100%)]' />
            </div>
            <Container size='wide' className='pt-8 pb-14 lg:pt-12 lg:pb-20'>
                <nav aria-label='Breadcrumb'>
                    <ol className='flex items-center gap-1.5 text-sm text-white/70'>
                        <li>
                            <Link href='/' className='transition-colors duration-150 hover:text-white'>
                                Home
                            </Link>
                        </li>
                        <li className='flex items-center gap-1.5'>
                            <ChevronRight className='size-3.5' aria-hidden='true' />
                            <span aria-current='page' className='text-white'>
                                {hero.title}
                            </span>
                        </li>
                    </ol>
                </nav>
                <div className='mt-10 lg:mt-14'>
                    <div className='max-w-[880px]'>
                        <Reveal>
                            <EyebrowPill icon={<LlcCrest />}>{hero.eyebrow}</EyebrowPill>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <h1 className='mt-6 max-w-[22ch] font-poppins text-[38px] leading-[1.05] font-semibold text-balance sm:text-[52px] lg:text-[64px]'>
                                {hero.title}
                            </h1>
                        </Reveal>
                        <Reveal delay={stagger(2)}>
                            <p className='mt-6 max-w-[38rem] text-lg leading-relaxed text-pretty text-white/80'>
                                {hero.text}
                            </p>
                        </Reveal>
                        <Reveal delay={stagger(3)} className='mt-9 flex flex-wrap gap-3'>
                            <Link
                                href={hero.cta.href}
                                className='btn-primary inline-flex h-12 items-center gap-2 rounded-control px-6 text-sm font-semibold btn-premium'>
                                {hero.cta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                            <a
                                href='#modules'
                                className='btn-outline-light inline-flex h-12 items-center rounded-control px-6 text-sm font-semibold btn-premium'>
                                View the modules
                            </a>
                        </Reveal>
                    </div>
                </div>

                {/* Floating facts badge: programme facts and headline numbers in one white bar. */}
                <Reveal
                    delay={stagger(4)}
                    className='mt-12 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:mt-16 lg:grid-cols-[repeat(3,minmax(0,1.35fr))_repeat(4,minmax(0,1fr))]'>
                    {facts.items.map((fact) => (
                        <div
                            key={fact.label}
                            className='flex items-center gap-3 rounded-lg bg-surface p-4 text-navy shadow-card'>
                            <SvgIcon src={fact.iconSrc} className='size-5 shrink-0 brightness-0' />
                            <dl>
                                <dt className='text-[13px] text-ink-muted'>{fact.label}</dt>
                                <dd className='text-[15px] leading-5 font-semibold'>{fact.value}</dd>
                            </dl>
                        </div>
                    ))}
                    {stats.map((stat) => (
                        <dl key={stat.label} className='rounded-lg bg-surface p-4 text-navy shadow-card'>
                            <dd className='font-poppins text-[26px] leading-none font-semibold tabular-nums'>
                                <CountUp value={stat.value} />
                            </dd>
                            <dt className='mt-1.5 text-[13px] text-ink-muted'>{stat.label}</dt>
                        </dl>
                    ))}
                </Reveal>
            </Container>
        </section>
    );
}

/** Who it is for: heading row, then the photo beside a bento of the five audience cards (first one featured). */
export async function MedicalAudience() {
    const audience = await getPageSection(SLUG, 'programmeAudience', audienceFallback);
    const ease = 'transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]';
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10'>
                    <div className='lg:col-span-7'>
                        <EyebrowPill icon={<LlcCrest />}>{audience.eyebrow}</EyebrowPill>
                        <h2 className={h2}>{audience.title}</h2>
                    </div>
                    <p className='text-lg leading-relaxed text-pretty text-ink-muted lg:col-span-5'>
                        {audience.description}
                    </p>
                </Reveal>

                <div className='mt-10 grid gap-5 lg:mt-14 lg:grid-cols-12'>
                    <Reveal
                        animation='fadeIn'
                        className='relative min-h-[320px] overflow-hidden rounded-lg lg:col-span-4'>
                        <Image
                            src='/images/medical-foundation/audience-team.webp'
                            alt='Medical team in theatre looking down at the camera'
                            fill
                            sizes='(min-width: 1024px) 420px, 100vw'
                            className='object-cover'
                        />
                    </Reveal>

                    <ul className='grid gap-5 sm:grid-cols-2 lg:col-span-8'>
                        {audience.items.map((item, index) => {
                            const featured = index === 0;
                            return (
                                <Reveal
                                    as='li'
                                    key={item.title}
                                    delay={stagger(index)}
                                    className={cn(
                                        'group flex h-full flex-col rounded-lg p-6 hover:bg-primary',
                                        ease,
                                        featured ? 'bg-navy sm:col-span-2' : 'bg-surface-soft'
                                    )}>
                                    <div className='flex items-start justify-between gap-4'>
                                        <SvgIcon
                                            src={item.iconSrc}
                                            className={cn(
                                                'size-8 transition-[filter] duration-500 group-hover:brightness-0 group-hover:invert',
                                                featured && 'brightness-0 invert'
                                            )}
                                        />
                                        <span
                                            className={cn(
                                                'text-[13px] font-semibold tabular-nums group-hover:text-white',
                                                ease,
                                                featured ? 'text-on-dark-muted' : 'text-ink-muted'
                                            )}>
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </div>
                                    <h3
                                        className={cn(
                                            'mt-8 font-poppins text-lg font-semibold group-hover:text-white',
                                            ease,
                                            featured ? 'text-white sm:text-[22px]' : 'text-navy'
                                        )}>
                                        {item.title}
                                    </h3>
                                    <p
                                        className={cn(
                                            'mt-1.5 text-[15px] leading-relaxed group-hover:text-white',
                                            ease,
                                            featured ? 'max-w-[56ch] text-on-dark-muted' : 'text-ink-muted'
                                        )}>
                                        {item.description}
                                    </p>
                                </Reveal>
                            );
                        })}
                    </ul>
                </div>
            </Container>
        </section>
    );
}

/** Why LLC: light band; sticky intro with the free-guidance panel on the left, the four reasons as a numbered list on the right. */
export async function MedicalWhy() {
    const why = await getPageSection(SLUG, 'whyChooseMedical', whyFallback);
    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide' className='grid gap-10 lg:grid-cols-12 lg:gap-16'>
                <div className='lg:sticky lg:top-32 lg:col-span-5 lg:self-start'>
                    <Reveal>
                        <EyebrowPill icon={<LlcCrest />}>{why.eyebrow}</EyebrowPill>
                        <h2 className={h2}>{why.title}</h2>
                        <p className='mt-5 text-lg leading-relaxed text-pretty text-ink-muted'>{why.description}</p>
                    </Reveal>
                    <Reveal delay={stagger(1)} className='mt-8 rounded-lg bg-primary p-6 text-white sm:p-7'>
                        <p className='text-[13px] font-semibold tracking-[0.12em] uppercase'>
                            Included for every student
                        </p>
                        <h3 className='mt-3 font-poppins text-[22px] leading-tight font-semibold'>
                            {why.highlight.title}
                        </h3>
                        <p className='mt-2 text-[15px] leading-relaxed'>{why.highlight.description}</p>
                    </Reveal>
                </div>

                <ol className='divide-y divide-line overflow-hidden rounded-lg bg-surface lg:col-span-7'>
                    {why.items.map((item, index) => (
                        <Reveal
                            as='li'
                            key={item.title}
                            delay={stagger(index)}
                            className='group grid grid-cols-[auto_1fr] gap-x-5 p-6 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-navy-soft sm:gap-x-7 sm:p-8'>
                            <span className='w-12 font-poppins text-[32px] leading-none font-semibold text-navy tabular-nums sm:w-14 sm:text-[40px]'>
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <div>
                                <div className='flex items-center gap-3'>
                                    <SvgIcon src={item.iconSrc} className='size-6 shrink-0' />
                                    <h3 className='font-poppins text-lg font-semibold text-navy sm:text-xl'>
                                        {item.title}
                                    </h3>
                                </div>
                                <p className='mt-2.5 text-[16px] leading-relaxed text-ink-muted'>{item.description}</p>
                            </div>
                        </Reveal>
                    ))}
                </ol>
            </Container>
        </section>
    );
}

/** Curriculum: intro and a student photo on the left (stretched to the grid), the seven modules as cards on the right. */
export async function MedicalModules() {
    const modules = await getPageSection(SLUG, 'coreModules', modulesFallback);
    const ease = 'transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]';
    const odd = modules.items.length % 2 === 1;
    return (
        <section id='modules' className='scroll-mt-24 bg-surface py-16 lg:py-24'>
            <Container size='wide' className='grid gap-10 lg:grid-cols-12 lg:gap-12'>
                <div className='flex flex-col lg:col-span-5'>
                    <Reveal>
                        <EyebrowPill icon={<LlcCrest />}>{modules.eyebrow}</EyebrowPill>
                        <h2 className={h2}>{modules.title}</h2>
                        <p className={lead}>{modules.description}</p>
                    </Reveal>
                    <Reveal
                        animation='fadeIn'
                        className='relative mt-8 min-h-[380px] flex-1 overflow-hidden rounded-lg bg-surface-soft'>
                        <Image
                            src='/images/medical-foundation/modules-student-lab.webp'
                            alt='Medical student in a university lab coat working in a lab'
                            fill
                            sizes='(min-width: 1024px) 500px, 100vw'
                            className='object-cover object-[35%_20%]'
                        />
                        <p className='absolute bottom-4 left-4 rounded-md bg-navy px-4 py-3 text-white'>
                            <span className='block font-poppins text-[22px] leading-none font-semibold tabular-nums'>
                                {modules.items.length}
                            </span>
                            <span className='mt-1 block text-[13px]'>core modules</span>
                        </p>
                    </Reveal>
                </div>

                <ol className='grid gap-4 sm:grid-cols-2 lg:col-span-7'>
                    {modules.items.map((item, index) => (
                        <Reveal
                            as='li'
                            key={item.title}
                            delay={stagger(index % 2)}
                            className={cn(
                                'group flex h-full flex-col rounded-lg bg-surface-soft p-6 hover:bg-navy',
                                ease,
                                odd && index === modules.items.length - 1 && 'sm:col-span-2'
                            )}>
                            <span className={cn('badge w-fit', ease)}>Module {String(index + 1).padStart(2, '0')}</span>
                            <h3
                                className={cn(
                                    'mt-5 font-poppins text-lg font-semibold text-navy group-hover:text-white',
                                    ease
                                )}>
                                {item.title}
                            </h3>
                            <p
                                className={cn(
                                    'mt-1.5 text-[15px] leading-relaxed text-ink-muted group-hover:text-white',
                                    ease
                                )}>
                                {item.description}
                            </p>
                        </Reveal>
                    ))}
                </ol>
            </Container>
        </section>
    );
}

/** Where it leads: the six degree pathways, then the partner schools as a slow logo marquee. */
export async function MedicalProgression() {
    const [pathways, partners] = await Promise.all([
        getPageSection(SLUG, 'progressionPathways', pathwaysFallback),
        getPageSection(SLUG, 'partnerSchools', partnersFallback)
    ]);
    return (
        <section className='overflow-hidden bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='mx-auto max-w-2xl text-center'>
                    <EyebrowPill className='mx-auto' icon={<LlcCrest />}>
                        {pathways.eyebrow}
                    </EyebrowPill>
                    <h2 className={h2}>{pathways.title}</h2>
                    <p className={lead}>{pathways.description}</p>
                </Reveal>
                <ul className='mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                    {pathways.items.map((item, index) => (
                        <Reveal
                            as='li'
                            key={item.title}
                            delay={stagger(index % 3)}
                            className='group flex h-full flex-col rounded-[8px] border border-line bg-surface p-7 transition-colors duration-300 hover:border-crimson hover:bg-crimson'>
                            <span className='flex size-16 items-center justify-center rounded-[10px] bg-navy text-white transition-colors duration-300 group-hover:bg-surface group-hover:text-crimson'>
                                <span
                                    aria-hidden='true'
                                    className='size-9 bg-current [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat]'
                                    style={{
                                        maskImage: `url(${item.iconSrc})`,
                                        WebkitMaskImage: `url(${item.iconSrc})`
                                    }}
                                />
                            </span>
                            <h3 className='mt-6 font-poppins text-xl font-semibold text-navy transition-colors duration-300 group-hover:text-white'>
                                {item.title}
                            </h3>
                            <p className='mt-2 text-[15px] leading-relaxed text-ink-muted transition-colors duration-300 group-hover:text-white'>
                                {item.description}
                            </p>
                        </Reveal>
                    ))}
                </ul>
            </Container>

            <div className='mt-20 lg:mt-28'>
                <Container size='wide'>
                    <Reveal className='mx-auto max-w-2xl text-center'>
                        <EyebrowPill className='mx-auto' icon={<LlcCrest />}>
                            {partners.eyebrow}
                        </EyebrowPill>
                        <h2 className={h2}>{partners.title}</h2>
                        <p className={lead}>{partners.description}</p>
                    </Reveal>
                </Container>
                <div className='mt-12 flex flex-col gap-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]'>
                    {LOGO_ROWS.map((row, rowIndex) => {
                        const shift = Math.floor((partners.logos.length * rowIndex) / LOGO_ROWS.length);
                        const logos = [...partners.logos.slice(shift), ...partners.logos.slice(0, shift)];
                        return (
                            <Marquee
                                key={rowIndex}
                                duration={row.duration}
                                direction={row.direction}
                                decorative={rowIndex > 0}
                                pauseOnHover
                                listClassName='flex items-center gap-5 pr-5'>
                                {logos.map((logo) => (
                                    <li
                                        key={logo.src}
                                        className='flex h-24 w-52 shrink-0 items-center justify-center rounded-[5px] border border-line bg-surface px-5'>
                                        <Image
                                            src={logo.src}
                                            alt={logo.alt}
                                            width={logo.width}
                                            height={logo.height}
                                            className='max-h-16 w-auto object-contain'
                                        />
                                    </li>
                                ))}
                            </Marquee>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/** Entry requirements: three columns with a navy header strip each. */
export async function MedicalRequirements() {
    const req = await getPageSection(SLUG, 'entryRequirements', requirementsFallback);
    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide'>
                <div className='grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16'>
                    <Reveal>
                        <EyebrowPill icon={<LlcCrest />}>{req.eyebrow}</EyebrowPill>
                        <h2 className={h2}>{req.title}</h2>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <p className='text-lg leading-relaxed text-ink-muted'>{req.description}</p>
                    </Reveal>
                </div>
                <ul className='mt-12 grid gap-4 lg:grid-cols-3'>
                    {req.groups.map((group, index) => (
                        <Reveal
                            as='li'
                            key={group.title}
                            delay={stagger(index)}
                            className='group overflow-hidden rounded-[16px] border border-line bg-surface transition-colors duration-300 hover:border-navy/30'>
                            <div className='flex items-center gap-3.5 px-7 pt-7'>
                                <span className='flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-navy-soft text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white'>
                                    <RequirementIcon index={index} />
                                </span>
                                <h3 className='font-poppins text-lg font-semibold text-navy'>{group.title}</h3>
                            </div>
                            <ul className='grid gap-3 px-7 pt-5 pb-7'>
                                {group.items.map((item) => (
                                    <li key={item} className='flex gap-3 text-[15px] leading-relaxed text-ink'>
                                        <Check
                                            className='mt-1 size-4 shrink-0 text-coral'
                                            strokeWidth={3}
                                            aria-hidden='true'
                                        />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}

/** Application journey: five numbered steps on a line, then the start CTA. */
export async function MedicalJourney() {
    const journey = await getPageSection(SLUG, 'applicationJourney', journeyFallback);
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='mx-auto max-w-2xl text-center'>
                    <EyebrowPill className='mx-auto' icon={<LlcCrest />}>
                        {journey.eyebrow}
                    </EyebrowPill>
                    <h2 className={h2}>{journey.title}</h2>
                    <p className={lead}>{journey.description}</p>
                </Reveal>
                <JourneyTimeline steps={journey.steps} />
                <Reveal className='mt-12 flex justify-center'>
                    <Link
                        href={journey.cta.href}
                        className='btn-primary inline-flex h-12 items-center gap-2 rounded-control px-7 text-sm font-semibold btn-premium'>
                        {journey.cta.label}
                        <ArrowRight className='size-4' aria-hidden='true' />
                    </Link>
                </Reveal>
            </Container>
        </section>
    );
}

/**
 * Student support: header row (title left, intro right), then a full-height photo beside one white panel holding the
 * two support lists as ruled rows (no checkmarks).
 */
export async function MedicalExperience() {
    const exp = await getPageSection(SLUG, 'studentExperience', experienceFallback);
    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10'>
                    <div className='lg:col-span-7'>
                        <EyebrowPill icon={<LlcCrest />}>{exp.eyebrow}</EyebrowPill>
                        <h2 className={h2}>{exp.title}</h2>
                    </div>
                    <p className='text-[17px] leading-[1.7] text-ink-muted lg:col-span-5'>{exp.description}</p>
                </Reveal>

                <div className='mt-10 grid gap-4 lg:mt-14 lg:grid-cols-12 lg:items-stretch'>
                    <Reveal
                        animation='fadeIn'
                        className='relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-4 lg:aspect-auto'>
                        <Image
                            src='/images/stock/classroom.webp'
                            alt='Students in a lecture with their tutor'
                            fill
                            sizes='(min-width: 1024px) 420px, 100vw'
                            className='object-cover'
                        />
                    </Reveal>
                    <Reveal delay={stagger(1)} className='grid rounded-xl bg-surface sm:grid-cols-2 lg:col-span-8'>
                        {exp.columns.map((column) => (
                            <div
                                key={column.title}
                                className='p-6 not-last:border-b not-last:border-line sm:p-8 sm:not-last:border-r sm:not-last:border-b-0'>
                                <h3 className='font-heading text-[20px] leading-7 font-bold text-navy'>
                                    {column.title}
                                </h3>
                                <ul className='mt-5 divide-y divide-line'>
                                    {column.items.map((item) => (
                                        <li key={item} className='py-3.5 text-[16px] leading-6 text-ink'>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}

/** Closing CTA over a classroom photo. */
export async function MedicalReady() {
    const ready = await getPageSection(SLUG, 'medicalReadyCta', readyFallback);
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='relative isolate overflow-hidden rounded-[5px] bg-navy px-8 py-14 text-center text-white sm:px-14 lg:py-20'>
                    <Image
                        src='/images/stock/care-practice.webp'
                        alt=''
                        fill
                        sizes='1200px'
                        className='-z-20 object-cover opacity-25'
                    />
                    <span aria-hidden='true' className='absolute inset-0 -z-10 bg-gradient-to-b from-navy/60 to-navy' />
                    <h2 className='mx-auto max-w-2xl font-poppins text-[30px] leading-tight font-semibold text-balance sm:text-[42px]'>
                        {ready.title}
                    </h2>
                    <p className='mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/80'>{ready.text}</p>
                    <div className='mt-9 flex flex-wrap justify-center gap-3'>
                        <Link
                            href={ready.primary.href}
                            className='btn-primary inline-flex h-12 items-center rounded-control px-7 text-sm font-semibold btn-premium'>
                            {ready.primary.label}
                        </Link>
                        <a
                            href={ready.phone.href}
                            className='btn-outline-light inline-flex h-12 items-center gap-2 rounded-control px-7 text-sm font-semibold btn-premium'>
                            <Phone className='size-4' aria-hidden='true' />
                            {ready.phone.label}
                        </a>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
