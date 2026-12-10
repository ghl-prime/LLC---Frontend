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
    Phone,
    Stethoscope
} from 'lucide-react';

import { Container } from '@/components/layout/container';
import { CountUp, Marquee, Reveal, stagger } from '@/components/motion';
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

import { JourneyTimeline } from './journey-timeline';

const SLUG = 'medical-foundation';

const pill =
    'inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5 text-sm font-semibold text-coral';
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
                <div className='mt-10 grid items-center gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10'>
                    <div className='lg:col-span-7'>
                        <Reveal>
                            <p className='inline-flex w-fit items-center gap-2 rounded-[5px] border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-semibold backdrop-blur-sm'>
                                <Stethoscope className='size-4 text-coral' aria-hidden='true' />
                                {hero.eyebrow}
                            </p>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <h1 className='mt-6 max-w-[14ch] font-poppins text-[38px] leading-[1.05] font-semibold text-balance sm:text-[52px] lg:text-[64px]'>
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
                                className='btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] bg-coral px-6 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                                {hero.cta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                            <a
                                href='#modules'
                                className='btn-premium inline-flex h-12 items-center rounded-[5px] border border-white/40 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-sm [--btn-fill:var(--color-surface)] hover:text-navy'>
                                View the modules
                            </a>
                        </Reveal>
                    </div>
                    <Reveal
                        delay={stagger(2)}
                        className='mx-auto w-full max-w-[440px] rounded-[5px] border border-white/20 bg-white/10 p-6 shadow-2xl shadow-navy-dark/40 backdrop-blur-md lg:col-span-5 lg:mr-0'>
                        <dl className='grid gap-4'>
                            {facts.items.map((fact) => (
                                <div key={fact.label} className='flex items-center gap-4'>
                                    <span className='flex size-11 shrink-0 items-center justify-center rounded-[5px] bg-white/15'>
                                        <SvgIcon src={fact.iconSrc} className='size-5' />
                                    </span>
                                    <div>
                                        <dt className='text-xs text-white/60'>{fact.label}</dt>
                                        <dd className='font-semibold'>{fact.value}</dd>
                                    </div>
                                </div>
                            ))}
                        </dl>
                        <dl className='mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[5px] bg-white/15'>
                            {stats.map((stat) => (
                                <div key={stat.label} className='bg-navy/70 p-4'>
                                    <dd className='font-poppins text-[28px] leading-none font-semibold tabular-nums'>
                                        <CountUp value={stat.value} />
                                    </dd>
                                    <dt className='mt-2 text-xs text-white/65'>{stat.label}</dt>
                                </div>
                            ))}
                        </dl>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}

/** Who it is for: a tall photo beside the five audience rows. */
export async function MedicalAudience() {
    const audience = await getPageSection(SLUG, 'programmeAudience', audienceFallback);
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide' className='grid gap-12 lg:grid-cols-12 lg:gap-16'>
                <Reveal
                    animation='fadeIn'
                    className='relative min-h-[380px] overflow-hidden rounded-[5px] lg:col-span-5'>
                    <Image
                        src={audience.image.src}
                        alt={audience.image.alt}
                        fill
                        sizes='(min-width: 1024px) 480px, 100vw'
                        className='object-cover'
                    />
                </Reveal>
                <div className='lg:col-span-7'>
                    <Reveal>
                        <p className={pill}>{audience.eyebrow}</p>
                        <h2 className={h2}>{audience.title}</h2>
                        <p className={lead}>{audience.description}</p>
                    </Reveal>
                    <ul className='mt-8 border-t border-line'>
                        {audience.items.map((item, index) => (
                            <Reveal
                                as='li'
                                key={item.title}
                                delay={stagger(index)}
                                className='group flex items-start gap-5 border-b border-line py-5'>
                                <span className='flex size-12 shrink-0 items-center justify-center rounded-[5px] bg-coral-soft transition-colors duration-300 group-hover:bg-navy'>
                                    <SvgIcon
                                        src={item.iconSrc}
                                        className='size-6 transition-[filter] duration-300 group-hover:brightness-0 group-hover:invert'
                                    />
                                </span>
                                <div>
                                    <h3 className='font-poppins text-lg font-semibold text-navy'>{item.title}</h3>
                                    <p className='mt-1 leading-relaxed text-ink-muted'>{item.description}</p>
                                </div>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </Container>
        </section>
    );
}

/** Why LLC: navy band, four reasons as glass tiles and the free-guidance highlight in coral. */
export async function MedicalWhy() {
    const why = await getPageSection(SLUG, 'whyChooseMedical', whyFallback);
    return (
        <section className='relative isolate overflow-hidden bg-navy py-16 text-white lg:py-24'>
            <span
                aria-hidden='true'
                className='absolute -top-40 -right-40 -z-10 size-[520px] rounded-full bg-coral/15 blur-3xl'
            />
            <Container size='wide'>
                <div className='grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16'>
                    <Reveal>
                        <p className='inline-flex w-fit rounded-[5px] bg-white/10 px-3 py-1.5 text-sm font-semibold'>
                            {why.eyebrow}
                        </p>
                        <h2 className='mt-5 font-poppins text-[30px] leading-[1.15] font-semibold text-balance sm:text-[40px]'>
                            {why.title}
                        </h2>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <p className='text-lg leading-relaxed text-white/75'>{why.description}</p>
                    </Reveal>
                </div>
                <ul className='mt-12 grid gap-4 sm:grid-cols-2'>
                    {why.items.map((item, index) => (
                        <Reveal
                            as='li'
                            key={item.title}
                            delay={stagger(index)}
                            className='rounded-[5px] border border-white/15 bg-white/[0.06] p-7 transition-colors duration-300 hover:border-white/30 hover:bg-white/10'>
                            <span className='flex size-12 items-center justify-center rounded-[5px] bg-white'>
                                <SvgIcon src={item.iconSrc} />
                            </span>
                            <h3 className='mt-5 font-poppins text-lg font-semibold'>{item.title}</h3>
                            <p className='mt-2 leading-relaxed text-white/70'>{item.description}</p>
                        </Reveal>
                    ))}
                </ul>
                <Reveal className='mt-4 flex flex-col gap-5 rounded-[5px] bg-coral p-7 sm:flex-row sm:items-center'>
                    <span className='flex size-12 shrink-0 items-center justify-center rounded-[5px] bg-white/20'>
                        <SvgIcon src={why.highlight.iconSrc} />
                    </span>
                    <div>
                        <h3 className='font-poppins text-lg font-semibold'>{why.highlight.title}</h3>
                        <p className='mt-1 leading-relaxed text-white/90'>{why.highlight.description}</p>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}

/** Curriculum: sticky intro on the left, the seven modules as a numbered list on the right. */
export async function MedicalModules() {
    const modules = await getPageSection(SLUG, 'coreModules', modulesFallback);
    return (
        <section id='modules' className='scroll-mt-24 bg-surface-soft py-16 lg:py-24'>
            <Container size='wide' className='grid gap-12 lg:grid-cols-12 lg:gap-16'>
                <div className='lg:col-span-5'>
                    <Reveal className='lg:sticky lg:top-[120px]'>
                        <p className={pill}>{modules.eyebrow}</p>
                        <h2 className={h2}>{modules.title}</h2>
                        <p className={lead}>{modules.description}</p>
                    </Reveal>
                </div>
                <ol className='grid gap-3 lg:col-span-7'>
                    {modules.items.map((item, index) => (
                        <Reveal
                            as='li'
                            key={item.title}
                            delay={stagger(index % 3)}
                            className='group flex gap-6 rounded-[5px] border border-transparent bg-surface p-6 transition-colors duration-300 hover:border-navy/20'>
                            <span className='font-poppins text-[32px] leading-none font-semibold text-navy/15 tabular-nums transition-colors duration-300 group-hover:text-coral'>
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <div>
                                <h3 className='font-poppins text-lg font-semibold text-navy'>{item.title}</h3>
                                <p className='mt-1.5 leading-relaxed text-ink-muted'>{item.description}</p>
                            </div>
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
                    <p className={`${pill} mx-auto`}>{pathways.eyebrow}</p>
                    <h2 className={h2}>{pathways.title}</h2>
                    <p className={lead}>{pathways.description}</p>
                </Reveal>
                <ul className='mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                    {pathways.items.map((item, index) => (
                        <Reveal
                            as='li'
                            key={item.title}
                            delay={stagger(index % 3)}
                            className='group relative flex items-center gap-5 overflow-hidden rounded-[5px] border border-line p-6 transition-colors duration-300 hover:border-navy hover:bg-navy'>
                            <span className='flex size-14 shrink-0 items-center justify-center rounded-full bg-coral-soft transition-colors duration-300 group-hover:bg-surface'>
                                <SvgIcon src={item.iconSrc} className='size-7' />
                            </span>
                            <div>
                                <h3 className='font-poppins text-lg font-semibold text-navy transition-colors duration-300 group-hover:text-white'>
                                    {item.title}
                                </h3>
                                <p className='mt-0.5 text-sm leading-relaxed text-ink-muted transition-colors duration-300 group-hover:text-white/75'>
                                    {item.description}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </Container>

            <div className='mt-20 lg:mt-28'>
                <Container size='wide'>
                    <Reveal className='mx-auto max-w-2xl text-center'>
                        <p className={`${pill} mx-auto`}>{partners.eyebrow}</p>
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
                        <p className={pill}>{req.eyebrow}</p>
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
                    <p className={`${pill} mx-auto`}>{journey.eyebrow}</p>
                    <h2 className={h2}>{journey.title}</h2>
                    <p className={lead}>{journey.description}</p>
                </Reveal>
                <JourneyTimeline steps={journey.steps} />
                <Reveal className='mt-12 flex justify-center'>
                    <Link
                        href={journey.cta.href}
                        className='btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] bg-coral px-7 text-sm font-semibold text-white [--btn-fill:var(--color-navy)]'>
                        {journey.cta.label}
                        <ArrowRight className='size-4' aria-hidden='true' />
                    </Link>
                </Reveal>
            </Container>
        </section>
    );
}

/** Student support: two lists side by side on a soft band, with the location photo between the header and lists. */
export async function MedicalExperience() {
    const [exp, facts] = await Promise.all([
        getPageSection(SLUG, 'studentExperience', experienceFallback),
        getPageSection(SLUG, 'programmeFacts', factsFallback)
    ]);
    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide' className='grid gap-12 lg:grid-cols-12 lg:gap-16'>
                <div className='lg:col-span-5'>
                    <Reveal>
                        <p className={pill}>{exp.eyebrow}</p>
                        <h2 className={h2}>{exp.title}</h2>
                        <p className={lead}>{exp.description}</p>
                    </Reveal>
                    {facts.image.src ? (
                        <Reveal
                            animation='fadeIn'
                            className='relative mt-8 aspect-[16/10] overflow-hidden rounded-[5px]'>
                            <Image
                                src={facts.image.src}
                                alt='London, where students study and settle in'
                                fill
                                sizes='(min-width: 1024px) 460px, 100vw'
                                className='object-cover'
                            />
                        </Reveal>
                    ) : null}
                </div>
                <div className='grid content-start gap-4 sm:grid-cols-2 lg:col-span-7'>
                    {exp.columns.map((column, index) => (
                        <Reveal key={column.title} delay={stagger(index)} className='rounded-[5px] bg-surface p-7'>
                            <h3 className='font-poppins text-lg font-semibold text-navy'>{column.title}</h3>
                            <ul className='mt-5 grid gap-3.5'>
                                {column.items.map((item) => (
                                    <li key={item} className='flex gap-3 text-[15px] leading-relaxed text-ink'>
                                        <span className='mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-navy text-white'>
                                            <Check className='size-3' strokeWidth={3} aria-hidden='true' />
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}

/** Closing CTA over the hero photo. */
export async function MedicalReady() {
    const [ready, hero] = await Promise.all([
        getPageSection(SLUG, 'medicalReadyCta', readyFallback),
        getPageSection(SLUG, 'medicalHero', heroFallback)
    ]);
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='relative isolate overflow-hidden rounded-[5px] bg-navy px-8 py-14 text-center text-white sm:px-14 lg:py-20'>
                    <Image src={hero.image.src} alt='' fill sizes='1200px' className='-z-20 object-cover opacity-25' />
                    <span aria-hidden='true' className='absolute inset-0 -z-10 bg-gradient-to-b from-navy/60 to-navy' />
                    <h2 className='mx-auto max-w-2xl font-poppins text-[30px] leading-tight font-semibold text-balance sm:text-[42px]'>
                        {ready.title}
                    </h2>
                    <p className='mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/80'>{ready.text}</p>
                    <div className='mt-9 flex flex-wrap justify-center gap-3'>
                        <Link
                            href={ready.primary.href}
                            className='btn-premium inline-flex h-12 items-center rounded-[5px] bg-coral px-7 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                            {ready.primary.label}
                        </Link>
                        <a
                            href={ready.phone.href}
                            className='btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] border border-white/40 px-7 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                            <Phone className='size-4' aria-hidden='true' />
                            {ready.phone.label}
                        </a>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
