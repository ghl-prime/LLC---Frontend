import Image from 'next/image';

import { Languages } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { LanguageMarquee } from '@/components/shared/language-marquee';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import {
    languages as languagesFallback,
    languagesIntro as languagesIntroFallback,
    languagesTitle as languagesTitleFallback
} from '@/content/languages';
import { getPageSection } from '@/lib/api';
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

/** "We Speak Your Language" band (Home + Services): centred header over two full-bleed greeting marquees. */
export async function LanguagesSection() {
    const [title, intro, languages] = await Promise.all([
        getPageSection('shared', 'languagesTitle', languagesTitleFallback),
        getPageSection('shared', 'languagesIntro', languagesIntroFallback),
        getPageSection('shared', 'languages', languagesFallback)
    ]);
    return (
        <section className='overflow-hidden bg-surface py-16 lg:py-24'>
            <Container className='flex flex-col items-center text-center'>
                <Reveal>
                    <Eyebrow className='inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5'>
                        <Languages className='size-4' aria-hidden='true' />
                        {intro.eyebrow}
                    </Eyebrow>
                </Reveal>
                <Reveal delay={stagger(1)}>
                    <Heading variant='h2' tone='ink' className='mt-4'>
                        {title}
                    </Heading>
                </Reveal>
                <Reveal delay={stagger(2)}>
                    <Text variant='lead' className='mx-auto mt-3 max-w-[560px]'>
                        {intro.text}
                    </Text>
                </Reveal>
            </Container>
            <div className='mt-10 lg:mt-14'>
                <LanguageMarquee languages={languages} />
            </div>
        </section>
    );
}
