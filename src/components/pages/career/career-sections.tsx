import Image from 'next/image';
import Link from 'next/link';

import { BriefcaseBusiness, Check, ChevronRight, Clock3, Mail, MessageCircle, Phone, Sprout } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { careerPage as careerPageFallback, joinTeam as joinTeamFallback } from '@/content/career';
import { getPageSection, getSiteConfig } from '@/lib/api';

const getCopy = () =>
    Promise.all([
        getPageSection('career', 'joinTeam', joinTeamFallback),
        getPageSection('career', 'careerPage', careerPageFallback)
    ]);

const eyebrowClass =
    'inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5 text-sm font-semibold text-coral';

/** Photo hero (advisers at work) under a navy overlay; the pitch on the left, a glass "now hiring" card on the right. */
export async function CareerHero() {
    const [[join, page], site] = await Promise.all([getCopy(), getSiteConfig()]);
    return (
        <section className='relative isolate overflow-hidden bg-navy text-white'>
            <div aria-hidden='true' className='absolute inset-0 -z-10'>
                <Image
                    src={page.hero.image.src}
                    alt=''
                    fill
                    priority
                    sizes='100vw'
                    className='animate-hero-settle object-cover object-[center_30%]'
                />
                <div className='absolute inset-0 bg-[linear-gradient(100deg,var(--color-navy)_10%,color-mix(in_oklab,var(--color-navy)_85%,transparent)_48%,color-mix(in_oklab,var(--color-navy)_40%,transparent)_100%)]' />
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
                                Career
                            </span>
                        </li>
                    </ol>
                </nav>

                <div className='mt-10 grid items-center gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10'>
                    <div className='lg:col-span-7'>
                        <Reveal>
                            <p className='inline-flex w-fit items-center gap-2 rounded-[5px] border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-semibold backdrop-blur-sm'>
                                <BriefcaseBusiness className='size-4 text-coral' aria-hidden='true' />
                                {page.hero.eyebrow}
                            </p>
                        </Reveal>
                        <Reveal delay={stagger(1)}>
                            <h1 className='mt-6 max-w-[16ch] font-poppins text-[36px] leading-[1.08] font-semibold text-balance sm:text-[48px] lg:text-[58px]'>
                                {join.title}
                            </h1>
                        </Reveal>
                        <Reveal delay={stagger(2)}>
                            <p className='mt-6 max-w-[36rem] text-lg leading-relaxed text-pretty text-white/80'>
                                {join.text}
                            </p>
                        </Reveal>
                        <Reveal delay={stagger(3)} className='mt-9 flex flex-wrap gap-3'>
                            <a
                                href={site.phone.href}
                                className='btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] bg-coral px-6 text-sm font-semibold text-white [--btn-fill:var(--color-surface)] hover:text-navy'>
                                <Phone className='size-4' aria-hidden='true' />
                                Call our HR team
                            </a>
                            <a
                                href={site.whatsapp.href}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='btn-premium inline-flex h-12 items-center gap-2 rounded-[5px] border border-white/40 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-sm [--btn-fill:var(--color-surface)] hover:text-navy'>
                                <MessageCircle className='size-4' aria-hidden='true' />
                                Message on WhatsApp
                            </a>
                        </Reveal>
                    </div>

                    <Reveal
                        delay={stagger(2)}
                        className='mx-auto w-full max-w-[400px] rounded-[5px] border border-white/20 bg-white/10 p-6 shadow-2xl shadow-navy-dark/40 backdrop-blur-md lg:col-span-5 lg:mr-0'>
                        <p className='inline-flex items-center gap-2.5 text-sm font-semibold'>
                            <span className='relative flex size-2.5' aria-hidden='true'>
                                <span className='absolute inset-0 animate-ping rounded-full bg-emerald-400/70 motion-reduce:animate-none' />
                                <span className='relative size-2.5 rounded-full bg-emerald-400' />
                            </span>
                            {page.hero.badge}
                        </p>
                        <p className='mt-6 border-t border-white/15 pt-5 font-poppins text-lg font-semibold'>
                            {page.hero.perksTitle}
                        </p>
                        <ul className='mt-4 grid gap-3.5'>
                            {join.perks.map((perk) => (
                                <li key={perk} className='flex gap-3 text-[15px] leading-snug text-white/85'>
                                    <span className='mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-coral'>
                                        <Check className='size-3' strokeWidth={3} aria-hidden='true' />
                                    </span>
                                    {perk}
                                </li>
                            ))}
                        </ul>
                        <p className='mt-6 flex items-center gap-2 rounded-[5px] bg-navy-dark/40 px-3 py-2.5 text-sm text-white/75'>
                            <Clock3 className='size-4 shrink-0 text-coral' aria-hidden='true' />
                            {site.businessHours.join(', ')}
                        </p>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}

const PROFILE_ICONS = { briefcase: BriefcaseBusiness, sprout: Sprout } as const;

/** "Who we are looking for": two profiles side by side, then a strip of photos from the office and partner sites. */
export async function CareerProfiles() {
    const [, page] = await getCopy();
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <div className='grid gap-10 lg:grid-cols-12 lg:gap-12'>
                    <Reveal className='lg:col-span-4'>
                        <p className={eyebrowClass}>{page.profiles.eyebrow}</p>
                        <h2 className='mt-5 font-poppins text-[30px] leading-tight font-semibold text-navy sm:text-[38px]'>
                            {page.profiles.title}
                        </h2>
                    </Reveal>
                    <ul className='grid gap-5 sm:grid-cols-2 lg:col-span-8'>
                        {page.profiles.items.map((item, index) => {
                            const Glyph = PROFILE_ICONS[item.icon];
                            return (
                                <Reveal
                                    as='li'
                                    key={item.title}
                                    delay={stagger(index + 1)}
                                    className='group relative overflow-hidden rounded-[5px] border border-line bg-surface p-7 transition-colors duration-200 hover:border-navy/30'>
                                    <span
                                        aria-hidden='true'
                                        className='absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-coral transition-transform duration-300 group-hover:scale-x-100'
                                    />
                                    <span className='flex size-12 items-center justify-center rounded-[5px] bg-navy text-white'>
                                        <Glyph className='size-6' aria-hidden='true' />
                                    </span>
                                    <h3 className='mt-6 font-poppins text-xl font-semibold text-navy'>{item.title}</h3>
                                    <p className='mt-3 leading-relaxed text-ink-muted'>{item.text}</p>
                                </Reveal>
                            );
                        })}
                    </ul>
                </div>

                <Reveal animation='fadeIn' className='mt-14 lg:mt-20'>
                    <h3 className='sr-only'>{page.gallery.title}</h3>
                    <ul className='grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
                        {page.gallery.photos.map((photo, index) => (
                            <li
                                key={photo.src}
                                className={`relative overflow-hidden rounded-[5px] ${index % 2 ? 'aspect-[4/5] lg:mt-10' : 'aspect-[4/5]'}`}>
                                <Image
                                    src={photo.src}
                                    alt={photo.alt}
                                    fill
                                    sizes='(min-width: 1024px) 290px, 50vw'
                                    className='object-cover transition-transform duration-500 hover:scale-[1.04]'
                                />
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </Container>
        </section>
    );
}

/** "How to apply": three real steps on a soft band, joined by a line. */
export async function CareerSteps() {
    const [, page] = await getCopy();
    return (
        <section className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='max-w-xl'>
                    <p className={eyebrowClass}>{page.steps.eyebrow}</p>
                    <h2 className='mt-5 font-poppins text-[30px] leading-tight font-semibold text-navy sm:text-[38px]'>
                        {page.steps.title}
                    </h2>
                </Reveal>
                <ol className='relative mt-12 grid gap-8 md:grid-cols-3 md:gap-6'>
                    <span
                        aria-hidden='true'
                        className='absolute top-6 right-[16%] left-6 hidden h-px bg-navy/15 md:block'
                    />
                    {page.steps.items.map((step, index) => (
                        <Reveal as='li' key={step.title} delay={stagger(index + 1)} className='relative'>
                            <span className='relative flex size-12 items-center justify-center rounded-full border-4 border-surface-soft bg-navy font-poppins font-semibold text-white tabular-nums'>
                                {index + 1}
                            </span>
                            <h3 className='mt-5 font-poppins text-lg font-semibold text-navy'>{step.title}</h3>
                            <p className='mt-2 max-w-[30ch] leading-relaxed text-ink-muted'>{step.text}</p>
                        </Reveal>
                    ))}
                </ol>
            </Container>
        </section>
    );
}

/** HR contact panel: photo on one side, phone / WhatsApp / email rows and hours on the other. */
export async function CareerContact() {
    const [[, page], site] = await Promise.all([getCopy(), getSiteConfig()]);
    const rows = [
        { icon: Phone, label: 'Call', value: site.phone.display, href: site.phone.href, external: false },
        {
            icon: MessageCircle,
            label: 'WhatsApp',
            value: site.whatsapp.display,
            href: site.whatsapp.href,
            external: true
        },
        { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}`, external: false }
    ];
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide'>
                <Reveal className='grid overflow-hidden rounded-[5px] bg-navy text-white lg:grid-cols-2'>
                    <div className='relative min-h-[260px]'>
                        <Image
                            src={page.contact.image.src}
                            alt={page.contact.image.alt}
                            fill
                            sizes='(min-width: 1024px) 600px, 100vw'
                            className='object-cover'
                        />
                    </div>
                    <div className='p-8 sm:p-12'>
                        <h2 className='font-poppins text-[28px] leading-tight font-semibold sm:text-[34px]'>
                            {page.contact.title}
                        </h2>
                        <p className='mt-3 text-white/75'>{page.contact.text}</p>
                        <ul className='mt-8 divide-y divide-white/10 border-y border-white/10'>
                            {rows.map(({ icon: Glyph, label, value, href, external }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                        className='group flex items-center gap-4 py-4 focus-visible:ring-2 focus-visible:ring-coral focus-visible:outline-none'>
                                        <span className='flex size-10 shrink-0 items-center justify-center rounded-[5px] bg-white/10 text-coral transition-colors duration-200 group-hover:bg-coral group-hover:text-white'>
                                            <Glyph className='size-[18px]' aria-hidden='true' />
                                        </span>
                                        <span className='min-w-0'>
                                            <span className='block text-xs text-white/60'>{label}</span>
                                            <span className='block truncate font-semibold tabular-nums'>{value}</span>
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <p className='mt-6 flex items-center gap-2 text-sm text-white/70'>
                            <Clock3 className='size-4 text-coral' aria-hidden='true' />
                            {site.businessHours.join(', ')}
                        </p>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}
