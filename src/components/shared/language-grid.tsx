import Image from 'next/image';

import { Languages } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { type LanguageFact, LanguageSelector } from '@/components/shared/language-selector';
import { EyebrowPill, Heading } from '@/components/shared/typography';
import { homeStats as homeStatsFallback } from '@/content/home';
import {
    languages as languagesFallback,
    languagesIntro as languagesIntroFallback,
    languagesTitle as languagesTitleFallback
} from '@/content/languages';
import { getPageSection, getSiteConfig } from '@/lib/api';
import type { Language } from '@/types';

/** White pill: 36px round flag + SF Pro 20/600 name; hovering shows the greeting in a speech bubble. */
function LanguagePill({ language }: { language: Language }) {
    return (
        <div
            tabIndex={0}
            className='group relative inline-flex h-[59px] items-center gap-2.5 rounded-full bg-surface py-3 pr-4 pl-2.5 outline-none focus-visible:ring-2 focus-visible:ring-coral'>
            <Image
                src={language.flagSrc}
                alt=''
                aria-hidden='true'
                width={36}
                height={36}
                unoptimized
                className='size-9'
            />
            <span className='type-h4 leading-[33px] text-ink'>{language.name}</span>
            <span
                role='tooltip'
                className='pointer-events-none absolute bottom-full left-[calc(100%-54px)] z-10 mb-[7px] translate-y-1 rounded-[50px_50px_50px_0] bg-surface px-3.5 py-2.5 type-mono leading-5 whitespace-nowrap text-ink opacity-0 shadow-bubble transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'>
                {language.greeting}
            </span>
        </div>
    );
}

export async function LanguagePillsGrid({ items }: { items?: ReadonlyArray<Language> }) {
    const languages = items ?? (await getPageSection('shared', 'languages', languagesFallback));
    return (
        <ul className='mx-auto flex max-w-[1146px] flex-wrap justify-center gap-x-4 gap-y-5 lg:grid lg:grid-cols-6 lg:gap-x-0 lg:pl-2.5 lg:[&>li:nth-child(13)]:col-start-2'>
            {languages.map((language, index) => (
                <Reveal key={language.name} as='li' distance={24} delay={stagger(index, 6, 0.05)}>
                    <LanguagePill language={language} />
                </Reveal>
            ))}
        </ul>
    );
}

/**
 * "We Speak Your Language" (Home + Services): eyebrow, title and intro over a two-column picker. Left: the 16
 * language buttons (greeting tooltip on hover, click to select). Right: a navy adviser card for the selected language
 * with real site facts, the three steps and booking / WhatsApp CTAs.
 */
export async function LanguagesSection() {
    const [title, intro, languages, homeStats, site] = await Promise.all([
        getPageSection('shared', 'languagesTitle', languagesTitleFallback),
        getPageSection('shared', 'languagesIntro', languagesIntroFallback),
        getPageSection('shared', 'languages', languagesFallback),
        getPageSection('home', 'homeStats', homeStatsFallback),
        getSiteConfig()
    ]);
    const stat = (pattern: RegExp) => homeStats.find((item) => pattern.test(item.label))?.value;
    const facts = [
        { key: 'free', value: '' },
        { key: 'enrolled', value: stat(/enrol/i) },
        { key: 'universities', value: stat(/universit/i) },
        { key: 'rating', value: String(site.googleReviews.rating) }
    ].filter((fact): fact is LanguageFact => fact.value !== undefined);

    return (
        <section aria-labelledby='languages-title' className='bg-surface-soft py-16 lg:py-24'>
            <Container size='wide'>
                <div className='grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10'>
                    <Reveal className='lg:col-span-7'>
                        <EyebrowPill icon={<Languages />}>{intro.eyebrow}</EyebrowPill>
                        <Heading id='languages-title' variant='h2' className='mt-4 lg:text-[40px] lg:leading-[1.15]'>
                            {title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(1)} className='lg:col-span-5'>
                        <p className='max-w-[520px] text-[17px] leading-[1.7] text-ink-muted'>
                            {intro.text.replace(/\s*Hover a greeting to see which one\.?/i, '')} Pick yours to see how
                            it works.
                        </p>
                    </Reveal>
                </div>
                <Reveal delay={stagger(2)} className='mt-10 lg:mt-12'>
                    <LanguageSelector
                        languages={languages}
                        facts={facts}
                        contactHref='/contact'
                        whatsappHref={site.whatsapp.href}
                    />
                </Reveal>
            </Container>
        </section>
    );
}
