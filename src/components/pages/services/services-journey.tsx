import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Check, ChevronRight, Mail, Phone } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { BrandGlyph } from '@/components/layout/social-icon';
import { Reveal, stagger } from '@/components/motion';
import { EyebrowPill, LlcCrest } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import {
    applicationSubmission as applicationFallback,
    documentVerification as documentsFallback,
    servicesHero as heroFallback,
    mockInterviews as interviewsFallback,
    servicesIntro as introFallback,
    servicesJourney as journeyFallback
} from '@/content/services';
import { getPageSection, getSiteConfig } from '@/lib/api';

import { JourneyRail } from './journey-rail';

const stageTitle = 'mt-4 font-poppins text-[28px] leading-tight font-semibold text-balance text-navy sm:text-[36px]';

/** Photo hero under a navy overlay; a glass card previews the four stages and links into them. */
export async function ServicesHero() {
    const [hero, intro, journey] = await Promise.all([
        getPageSection('services', 'servicesHero', heroFallback),
        getPageSection('services', 'servicesIntro', introFallback),
        getPageSection('services', 'servicesJourney', journeyFallback)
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
                    className='animate-hero-settle object-cover object-[70%_10%]'
                />
                <div className='absolute inset-0 bg-[linear-gradient(100deg,var(--color-navy)_10%,color-mix(in_oklab,var(--color-navy)_85%,transparent)_50%,color-mix(in_oklab,var(--color-navy)_45%,transparent)_100%)]' />
            </div>
            <Container size='wide' className='pt-8 pb-16 lg:pt-12 lg:pb-24'>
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
                            <EyebrowPill icon={<LlcCrest />}>{hero.title}</EyebrowPill>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <h1 className='mt-6 max-w-[22ch] font-poppins text-[32px] leading-[1.1] font-semibold text-balance sm:text-[44px] lg:text-[50px]'>
                                {intro.title}
                            </h1>
                        </Reveal>
                        <Reveal delay={stagger(2)}>
                            <p className='mt-6 max-w-[36rem] text-lg leading-relaxed text-pretty text-white/80'>
                                {journey.heroText}
                            </p>
                        </Reveal>
                        <Reveal delay={stagger(3)} className='mt-9 flex flex-wrap gap-3'>
                            <Button asChild variant='primary' size='cta'>
                                <Link href={journey.primaryCta.href}>
                                    {journey.primaryCta.label}
                                    <ArrowRight className='size-4' aria-hidden='true' />
                                </Link>
                            </Button>
                            <Button asChild variant='outlineOnDark' size='cta'>
                                <a href={journey.secondaryCta.href}>{journey.secondaryCta.label}</a>
                            </Button>
                        </Reveal>
                    </div>
                    <Reveal
                        delay={stagger(2)}
                        className='mx-auto w-full max-w-[420px] rounded-[5px] border border-white/20 bg-white/10 p-6 shadow-2xl shadow-navy-dark/40 backdrop-blur-md lg:col-span-5 lg:mr-0'>
                        <p className='font-poppins text-lg font-semibold'>{journey.cardTitle}</p>
                        <ol className='mt-5 grid border-t border-white/15'>
                            {journey.stages.map((stage, index) => (
                                <li key={stage.id} className='border-b border-white/15'>
                                    <a
                                        href={`#${stage.id}`}
                                        className='group flex items-center gap-4 py-3.5 focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                                        <span className='flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 font-poppins text-sm font-semibold tabular-nums transition-colors duration-200 group-hover:bg-coral'>
                                            {index + 1}
                                        </span>
                                        <span className='min-w-0 flex-1'>
                                            <span className='block text-[15px] font-semibold'>{stage.label}</span>
                                            <span className='block truncate text-[13px] text-white/65'>
                                                {stage.summary}
                                            </span>
                                        </span>
                                        <ArrowRight
                                            className='size-4 shrink-0 text-white/50 transition-[translate,color] duration-200 group-hover:translate-x-1 group-hover:text-coral'
                                            aria-hidden='true'
                                        />
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}

/** The four stages, each with its own layout, beside a sticky rail that tracks the stage in view. */
export async function ServicesJourney() {
    const [intro, documents, application, interviews, journey] = await Promise.all([
        getPageSection('services', 'servicesIntro', introFallback),
        getPageSection('services', 'documentVerification', documentsFallback),
        getPageSection('services', 'applicationSubmission', applicationFallback),
        getPageSection('services', 'mockInterviews', interviewsFallback),
        getPageSection('services', 'servicesJourney', journeyFallback)
    ]);
    const [guidance, docs, apply, prep] = journey.stages;

    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide' className='grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16'>
                <aside className='hidden lg:block'>
                    <div className='sticky top-[120px]'>
                        <JourneyRail stages={journey.stages} />
                    </div>
                </aside>

                <div className='grid gap-20 lg:gap-28'>
                    {/* 1. Guidance */}
                    <article id={guidance?.id} className='scroll-mt-[110px]'>
                        <div className='grid items-center gap-10 md:grid-cols-2'>
                            <Reveal>
                                <EyebrowPill icon={<LlcCrest />}>{intro.eyebrow}</EyebrowPill>
                                <h2 className={stageTitle}>{intro.subtitle}</h2>
                                <p className='mt-4 text-lg leading-relaxed text-ink-muted'>{intro.text}</p>
                            </Reveal>
                            <Reveal animation='fadeIn' delay={stagger(1)} className='relative'>
                                <div className='relative aspect-[5/4] overflow-hidden rounded-[5px]'>
                                    <Image
                                        src={intro.image.src}
                                        alt={intro.image.alt}
                                        fill
                                        sizes='(min-width: 1024px) 420px, 100vw'
                                        className='object-cover'
                                    />
                                </div>
                                <span
                                    aria-hidden='true'
                                    className='absolute -bottom-3 -left-3 -z-10 h-2/3 w-2/3 rounded-[5px] bg-coral-soft'
                                />
                            </Reveal>
                        </div>
                        <ul className='mt-10 grid gap-px overflow-hidden rounded-[5px] border border-line bg-line sm:grid-cols-2'>
                            {intro.features.map((feature, index) => (
                                <Reveal as='li' key={feature.title} delay={stagger(index)} className='bg-surface p-7'>
                                    <Image
                                        src={feature.iconSrc}
                                        alt=''
                                        aria-hidden='true'
                                        width={feature.iconSize}
                                        height={feature.iconSize}
                                    />
                                    <h3 className='mt-5 font-poppins text-lg font-semibold text-navy'>
                                        {feature.title}
                                    </h3>
                                    <p className='mt-2 leading-relaxed text-ink-muted'>{feature.description}</p>
                                </Reveal>
                            ))}
                        </ul>
                    </article>

                    {/* 2. Documents */}
                    <article id={docs?.id} className='scroll-mt-[110px]'>
                        <Reveal className='max-w-2xl'>
                            <EyebrowPill icon={<LlcCrest />}>{documents.eyebrow}</EyebrowPill>
                            <h2 className={stageTitle}>{documents.title}</h2>
                            <p className='mt-4 text-lg leading-relaxed text-ink-muted'>{documents.description}</p>
                        </Reveal>
                        <ul className='mt-10 grid gap-4 sm:grid-cols-2'>
                            {documents.items.map((item, index) => (
                                <Reveal
                                    as='li'
                                    key={item.title}
                                    delay={stagger(index)}
                                    className='group flex gap-5 rounded-[5px] bg-surface-soft p-6 transition-colors duration-300 hover:bg-navy'>
                                    <span className='flex size-14 shrink-0 items-center justify-center rounded-[5px] bg-surface transition-colors duration-300'>
                                        <Image
                                            src={item.iconSrc}
                                            alt=''
                                            aria-hidden='true'
                                            width={item.iconWidth * 0.75}
                                            height={item.iconHeight * 0.75}
                                        />
                                    </span>
                                    <div>
                                        <h3 className='font-poppins text-lg font-semibold text-navy transition-colors duration-300 group-hover:text-white'>
                                            {item.title}
                                        </h3>
                                        <p className='mt-1.5 leading-relaxed text-ink-muted transition-colors duration-300 group-hover:text-white/75'>
                                            {item.description}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </ul>
                    </article>

                    {/* 3. Application */}
                    <article
                        id={apply?.id}
                        className='scroll-mt-[110px] overflow-hidden rounded-[5px] bg-navy text-white'>
                        <div className='grid lg:grid-cols-2'>
                            <div className='p-8 sm:p-10'>
                                <Reveal>
                                    <EyebrowPill icon={<LlcCrest />}>{application.eyebrow}</EyebrowPill>
                                    <h2 className='mt-4 font-poppins text-[28px] leading-tight font-semibold text-balance sm:text-[34px]'>
                                        {application.title}
                                    </h2>
                                    <p className='mt-4 leading-relaxed text-white/75'>{application.description}</p>
                                </Reveal>
                                <ul className='mt-8 grid gap-4'>
                                    {application.items.map((item, index) => (
                                        <Reveal as='li' key={item} delay={stagger(index)} className='flex gap-3'>
                                            <span className='mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-coral'>
                                                <Check className='size-3.5' strokeWidth={3} aria-hidden='true' />
                                            </span>
                                            <span className='leading-relaxed text-white/90'>{item}</span>
                                        </Reveal>
                                    ))}
                                </ul>
                            </div>
                            <div className='relative min-h-[320px] bg-black'>
                                <video
                                    className='absolute inset-0 size-full object-cover'
                                    src={application.video.src}
                                    poster={application.video.poster.src}
                                    controls
                                    preload='metadata'
                                    playsInline
                                    aria-label={application.title}>
                                    <track kind='captions' />
                                </video>
                            </div>
                        </div>
                    </article>

                    {/* 4. Interviews and tests */}
                    <article id={prep?.id} className='scroll-mt-[110px]'>
                        <Reveal className='max-w-2xl'>
                            <EyebrowPill icon={<LlcCrest />}>{interviews.eyebrow}</EyebrowPill>
                            <h2 className={stageTitle}>{interviews.title}</h2>
                            <p className='mt-4 text-lg leading-relaxed text-ink-muted'>{interviews.description}</p>
                        </Reveal>
                        <ul className='mt-10 grid gap-4 md:grid-cols-3'>
                            {interviews.items.map((item, index) => (
                                <Reveal
                                    as='li'
                                    key={item.title}
                                    delay={stagger(index)}
                                    className='group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[5px] p-6 text-white'>
                                    <Image
                                        src={item.image.src}
                                        alt={item.image.alt}
                                        fill
                                        sizes='(min-width: 1024px) 300px, 100vw'
                                        className='-z-20 object-cover transition-transform duration-700 group-hover:scale-105'
                                    />
                                    <span
                                        aria-hidden='true'
                                        className='absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/60 to-transparent transition-opacity duration-300'
                                    />
                                    <h3 className='font-poppins text-xl font-semibold'>{item.title}</h3>
                                    <p className='mt-2 grid grid-rows-[0fr] text-sm leading-relaxed text-white/85 transition-[grid-template-rows] duration-300 group-hover:grid-rows-[1fr] max-md:grid-rows-[1fr]'>
                                        <span className='overflow-hidden'>{item.description}</span>
                                    </p>
                                </Reveal>
                            ))}
                        </ul>
                    </article>
                </div>
            </Container>
        </section>
    );
}

/** Slim contact band closing the journey. */
export async function ServicesContact() {
    const [journey, site] = await Promise.all([
        getPageSection('services', 'servicesJourney', journeyFallback),
        getSiteConfig()
    ]);
    return (
        <section className='bg-surface py-12 lg:py-16'>
            <Container size='wide'>
                <div className='grid items-center gap-8 rounded-xl bg-navy px-6 py-10 sm:px-12 sm:py-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12'>
                    <div>
                        <h2 className='font-heading text-[28px] leading-[1.2] font-bold text-white sm:text-[36px]'>
                            {journey.contactTitle}
                        </h2>
                        <p className='mt-3 text-[16px] leading-[1.65] text-on-dark-muted'>{journey.contactText}</p>
                        <p className='mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-white'>
                            <a
                                href={site.phone.href}
                                className='inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'>
                                <Phone className='size-4' aria-hidden='true' />
                                {site.phone.display}
                            </a>
                            <a
                                href={`mailto:${site.email}`}
                                className='inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'>
                                <Mail className='size-4' aria-hidden='true' />
                                {site.email}
                            </a>
                        </p>
                    </div>
                    <div className='flex flex-wrap gap-3'>
                        <Button asChild variant='primary' size='cta'>
                            <Link href='/contact'>
                                Book an appointment
                                <ArrowRight className='size-4' aria-hidden='true' />
                            </Link>
                        </Button>
                        <Button asChild variant='outlineOnDark' size='cta'>
                            <a href={site.whatsapp.href} target='_blank' rel='noopener noreferrer'>
                                <BrandGlyph glyph='whatsapp' className='size-[18px]' />
                                WhatsApp us
                            </a>
                        </Button>
                    </div>
                </div>
            </Container>
        </section>
    );
}
