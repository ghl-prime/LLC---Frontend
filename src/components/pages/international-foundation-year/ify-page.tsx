import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Check, ChevronRight, GraduationCap, Phone } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { CountUp, Reveal, stagger } from '@/components/motion';
import {
    ifyAlumni as alumniFallback,
    ifyBenefits as benefitsFallback,
    ifyHero as heroFallback,
    ifyJourney as journeyFallback,
    ifyStudyLocation as locationFallback,
    ifyOverview as overviewFallback,
    ifyProgression as progressionFallback,
    ifyRequirements as requirementsFallback,
    ifySubjectRoutes as routesFallback,
    ifyStats as statsFallback
} from '@/content/international-foundation-year';
import { getPageSection } from '@/lib/api';
import { cn } from '@/lib/utils';

import { UniversityFinder } from './university-finder';

const SLUG = 'international-foundation-year';
const pill =
    'inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5 text-sm font-semibold text-coral';
const h2 = 'mt-5 font-poppins text-[30px] leading-[1.15] font-semibold text-balance text-navy sm:text-[40px]';
const lead = 'mt-4 text-lg leading-relaxed text-pretty text-ink-muted';
const primaryBtn =
    'btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] bg-coral px-6 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy';
const ghostBtn =
    'btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] border border-white/40 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-sm [--btn-fill:var(--color-surface)] hover:text-navy';

function SvgIcon({ src, className = 'size-5' }: { src: string; className?: string }) {
    return <Image src={src} alt='' aria-hidden='true' width={24} height={24} className={className} />;
}

/** Photo hero with the four headline figures in a glass panel. */
export async function IfyHero() {
    const [hero, stats] = await Promise.all([
        getPageSection(SLUG, 'ifyHero', heroFallback),
        getPageSection(SLUG, 'ifyStats', statsFallback)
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
                    className='animate-hero-settle object-cover'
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
                                <GraduationCap className='size-4 text-coral' aria-hidden='true' />
                                {hero.eyebrow}
                            </p>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <h1 className='mt-6 max-w-[14ch] font-poppins text-[38px] leading-[1.05] font-semibold text-balance sm:text-[52px] lg:text-[64px]'>
                                {hero.title}
                            </h1>
                        </Reveal>
                        <Reveal delay={stagger(2)}>
                            <p className='mt-6 max-w-[34rem] text-xl leading-relaxed text-pretty text-white/80'>
                                {hero.text}
                            </p>
                        </Reveal>
                        <Reveal delay={stagger(3)} className='mt-9 flex flex-wrap gap-3'>
                            <Link href={hero.cta.href} className={primaryBtn}>
                                {hero.cta.label}
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                            <a href='#overview' className={ghostBtn}>
                                Watch the overview
                            </a>
                        </Reveal>
                    </div>
                    <Reveal delay={stagger(2)} className='mx-auto w-full max-w-[440px] lg:col-span-5 lg:mr-0'>
                        <dl className='grid grid-cols-2 gap-px overflow-hidden rounded-[5px] border border-white/20 bg-white/15 shadow-2xl shadow-navy-dark/40 backdrop-blur-md'>
                            {stats.map((stat) => (
                                <div key={stat.label} className='flex flex-col bg-navy/60 p-5'>
                                    <dd className='font-poppins text-[26px] leading-none font-semibold whitespace-nowrap tabular-nums sm:text-[32px]'>
                                        <CountUp value={stat.value} />
                                    </dd>
                                    <dt className='mt-3 text-sm leading-snug text-white/70'>{stat.label}</dt>
                                </div>
                            ))}
                        </dl>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}

/** What it is: intro and video side by side, then the five features in a hairline grid. */
export async function IfyOverview() {
    const overview = await getPageSection(SLUG, 'ifyOverview', overviewFallback);
    return (
        <section id='overview' className='scroll-mt-24 bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <div className='grid items-center gap-10 lg:grid-cols-12 lg:gap-16'>
                    <Reveal className='lg:col-span-5'>
                        <p className={pill}>{overview.eyebrow}</p>
                        <h2 className={h2}>{overview.title}</h2>
                        <p className={lead}>{overview.paragraphs[0]}</p>
                    </Reveal>
                    <Reveal
                        animation='fadeIn'
                        delay={stagger(1)}
                        className='aspect-video overflow-hidden rounded-[5px] bg-navy shadow-[0_30px_60px_-30px_rgba(32,50,106,0.55)] lg:col-span-7'>
                        <iframe
                            className='size-full'
                            src={`https://www.youtube-nocookie.com/embed/${overview.video.youtubeId}?rel=0`}
                            title={overview.video.title}
                            loading='lazy'
                            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                            allowFullScreen
                        />
                    </Reveal>
                </div>
                <ul className='mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6'>
                    {overview.features.map((feature, index) => (
                        <Reveal
                            as='li'
                            key={feature.title}
                            delay={stagger(index % 3)}
                            className={cn(
                                'group rounded-[5px] border border-line bg-surface p-7 transition-colors duration-300 hover:border-coral/30 hover:bg-coral-soft/60',
                                index < 3 ? 'lg:col-span-2' : 'lg:col-span-3',
                                index === 4 && 'sm:col-span-2 lg:col-span-3'
                            )}>
                            <span className='flex size-11 items-center justify-center rounded-[5px] bg-coral-soft transition-colors duration-300 group-hover:bg-surface'>
                                <SvgIcon src={feature.iconSrc} />
                            </span>
                            <h3 className='mt-5 font-poppins text-lg font-semibold text-navy'>{feature.title}</h3>
                            <p className='mt-2 text-[15px] leading-relaxed text-ink-muted'>{feature.text}</p>
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}

/** Key benefits on navy: eight rows in two columns beside the 98% completion figure. */
export async function IfyBenefits() {
    const benefits = await getPageSection(SLUG, 'ifyBenefits', benefitsFallback);
    return (
        <section className='relative isolate overflow-hidden bg-navy py-16 text-white lg:py-24'>
            <span
                aria-hidden='true'
                className='absolute -bottom-48 -left-40 -z-10 size-[560px] rounded-full bg-coral/15 blur-3xl'
            />
            <Container size='wide' className='grid gap-12 lg:grid-cols-12 lg:gap-16'>
                <div className='lg:col-span-4'>
                    <Reveal className='lg:sticky lg:top-[120px]'>
                        <p className='inline-flex w-fit rounded-[5px] bg-white/10 px-3 py-1.5 text-sm font-semibold'>
                            {benefits.eyebrow}
                        </p>
                        <h2 className='mt-5 font-poppins text-[34px] leading-tight font-semibold sm:text-[44px]'>
                            {benefits.title}
                        </h2>
                        <div className='mt-8 rounded-[5px] bg-coral p-7'>
                            <p className='font-poppins text-[64px] leading-none font-semibold tabular-nums'>
                                <CountUp value={benefits.highlight.title ?? ''} />
                            </p>
                            <p className='mt-3 leading-relaxed text-white/90'>{benefits.highlight.text}</p>
                        </div>
                        <p className='mt-4 text-sm text-white/55'>{benefits.description}</p>
                    </Reveal>
                </div>
                <ul className='grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-8'>
                    {benefits.items.map((item, index) => (
                        <Reveal
                            as='li'
                            key={item.text}
                            delay={stagger(index % 2)}
                            className='flex gap-4 border-b border-white/10 py-6'>
                            <span className='flex size-11 shrink-0 items-center justify-center rounded-[5px] bg-white'>
                                <SvgIcon src={item.iconSrc} />
                            </span>
                            <p className='leading-relaxed text-white/85'>{item.text}</p>
                        </Reveal>
                    ))}
                </ul>
            </Container>
        </section>
    );
}

/** Subject routes: the two core modules every student takes, then the twelve subject modules to choose from. */
export async function IfySubjectRoutes() {
    const routes = await getPageSection(SLUG, 'ifySubjectRoutes', routesFallback);
    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='max-w-3xl'>
                    <p className={pill}>{routes.eyebrow}</p>
                    <h2 className={h2}>{routes.title}</h2>
                    <p className={lead}>{routes.description}</p>
                </Reveal>
                <div className='mt-12 grid gap-6 lg:grid-cols-12'>
                    <div className='flex flex-col lg:col-span-5'>
                        <p className='text-sm font-semibold text-navy'>Every student takes</p>
                        <div className='mt-4 grid flex-1 auto-rows-fr gap-4'>
                            {routes.coreModules.map((module, index) => (
                                <Reveal
                                    key={module.title}
                                    delay={stagger(index)}
                                    className='flex flex-col justify-center rounded-[5px] bg-navy p-6 text-white'>
                                    <h3 className='font-poppins text-xl font-semibold'>{module.title}</h3>
                                    <p className='mt-2 leading-relaxed text-white/75'>{module.description}</p>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                    <div className='flex flex-col lg:col-span-7'>
                        <p className='text-sm font-semibold text-navy'>
                            Plus three of these {routes.subjectModules.length}
                        </p>
                        <ul className='mt-4 grid flex-1 auto-rows-fr grid-cols-2 gap-4 sm:grid-cols-3'>
                            {routes.subjectModules.map((module, index) => (
                                <Reveal
                                    as='li'
                                    key={module.title}
                                    delay={stagger(index % 3)}
                                    className='group flex items-center gap-3 rounded-[5px] border border-line bg-surface px-4 py-4 transition-colors duration-300 hover:border-navy hover:bg-navy'>
                                    <span className='font-poppins text-sm font-semibold text-coral tabular-nums'>
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className='text-[15px] font-medium text-navy transition-colors duration-300 group-hover:text-white'>
                                        {module.title}
                                    </span>
                                </Reveal>
                            ))}
                        </ul>
                    </div>
                </div>
            </Container>
        </section>
    );
}

/** University progression: searchable partner list and the conditions note. */
export async function IfyProgression() {
    const progression = await getPageSection(SLUG, 'ifyProgression', progressionFallback);
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <div className='grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16'>
                    <Reveal>
                        <p className={pill}>{progression.eyebrow}</p>
                        <h2 className={h2}>{progression.title}</h2>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <p className='text-lg leading-relaxed text-ink-muted'>{progression.description}</p>
                    </Reveal>
                </div>
                <Reveal className='mt-12'>
                    <UniversityFinder universities={progression.universities} />
                </Reveal>
                <p className='mt-10 rounded-[5px] bg-surface-soft px-5 py-4 text-sm leading-relaxed text-ink-muted'>
                    <strong className='font-semibold text-navy'>{progression.disclaimer.label}</strong>{' '}
                    {progression.disclaimer.text}
                </p>
            </Container>
        </section>
    );
}

/** Entry requirements: three columns with a coral top edge. */
export async function IfyRequirements() {
    const req = await getPageSection(SLUG, 'ifyRequirements', requirementsFallback);
    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='max-w-2xl'>
                    <p className={pill}>{req.eyebrow}</p>
                    <h2 className={h2}>{req.title}</h2>
                    <p className={lead}>{req.description}</p>
                </Reveal>
                <ul className='mt-12 grid gap-4 lg:grid-cols-3'>
                    {req.groups.map((group, index) => (
                        <Reveal
                            as='li'
                            key={group.title}
                            delay={stagger(index)}
                            className='overflow-hidden rounded-[5px] bg-surface'>
                            <h3 className='border-t-4 border-coral px-7 pt-6 font-poppins text-lg font-semibold text-navy'>
                                {group.title}
                            </h3>
                            <ul className='grid gap-3 px-7 pt-4 pb-7'>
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

/** Journey: four illustrated steps joined by a line, then Apply. */
export async function IfyJourney() {
    const journey = await getPageSection(SLUG, 'ifyJourney', journeyFallback);
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='mx-auto max-w-2xl text-center'>
                    <p className={`${pill} mx-auto`}>{journey.eyebrow}</p>
                    <h2 className={h2}>{journey.title}</h2>
                    <p className={lead}>{journey.description}</p>
                </Reveal>
                <ol className='relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6'>
                    <span
                        aria-hidden='true'
                        className='absolute top-6 right-[12%] left-[12%] hidden h-px bg-navy/15 lg:block'
                    />
                    {journey.steps.map((step, index) => (
                        <Reveal as='li' key={step.text} delay={stagger(index)} className='relative text-center'>
                            <span className='relative mx-auto flex size-12 items-center justify-center rounded-full border-4 border-surface bg-navy font-poppins font-semibold text-white tabular-nums'>
                                {index + 1}
                            </span>

                            <p className='mx-auto mt-5 max-w-[26ch] text-[17px] leading-relaxed font-medium text-navy'>
                                {step.text}
                            </p>
                        </Reveal>
                    ))}
                </ol>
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

/** Where you study: photo with the four facts as a navy panel; the fee stands out. */
export async function IfyStudyLocation() {
    const location = await getPageSection(SLUG, 'ifyStudyLocation', locationFallback);
    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide' className='grid gap-10 lg:grid-cols-12 lg:gap-16'>
                <Reveal className='flex flex-col justify-center lg:col-span-5'>
                    <p className={pill}>{location.eyebrow}</p>
                    <h2 className={h2}>{location.title}</h2>
                    <p className={lead}>{location.description}</p>
                </Reveal>
                <Reveal
                    animation='fadeIn'
                    delay={stagger(1)}
                    className='relative isolate overflow-hidden rounded-[5px] lg:col-span-7'>
                    <div className='relative aspect-[16/10]'>
                        <Image
                            src={location.image.src}
                            alt={location.image.alt}
                            fill
                            sizes='(min-width: 1024px) 700px, 100vw'
                            className='object-cover'
                        />
                    </div>
                    <dl className='grid grid-cols-2 gap-px bg-white/15 sm:grid-cols-4'>
                        {location.facts.map((fact) => (
                            <div key={fact.label} className={cn('bg-navy p-5 text-white', fact.note && 'bg-coral')}>
                                <SvgIcon src={fact.iconSrc} className='size-5' />
                                <dt className='mt-3 text-xs text-white/70'>{fact.label}</dt>
                                <dd className='mt-0.5 font-semibold'>{fact.value}</dd>
                                {fact.note ? <dd className='mt-1 text-xs text-white/85'>{fact.note}</dd> : null}
                            </div>
                        ))}
                    </dl>
                </Reveal>
            </Container>
        </section>
    );
}

/** Closing call to action (alumni story). */
export async function IfyAlumni() {
    const [alumni, hero] = await Promise.all([
        getPageSection(SLUG, 'ifyAlumni', alumniFallback),
        getPageSection(SLUG, 'ifyHero', heroFallback)
    ]);
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='relative isolate overflow-hidden rounded-[5px] bg-navy px-8 py-14 text-center text-white sm:px-14 lg:py-20'>
                    <Image src={hero.image.src} alt='' fill sizes='1200px' className='-z-20 object-cover opacity-25' />
                    <span aria-hidden='true' className='absolute inset-0 -z-10 bg-gradient-to-b from-navy/60 to-navy' />
                    <h2 className='mx-auto max-w-2xl font-poppins text-[30px] leading-tight font-semibold text-balance sm:text-[42px]'>
                        {alumni.title}
                    </h2>
                    <p className='mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/80'>{alumni.description}</p>
                    <div className='mt-9 flex flex-wrap justify-center gap-3'>
                        <Link href={hero.cta.href} className={primaryBtn}>
                            {hero.cta.label}
                        </Link>
                        <a href={alumni.cta.href} className={ghostBtn}>
                            <Phone className='size-4' aria-hidden='true' />
                            {alumni.cta.label}
                        </a>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
