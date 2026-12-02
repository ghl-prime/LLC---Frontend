import Image from 'next/image';

import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading } from '@/components/shared/typography';
import { languages as languagesFallback, languagesTitle as languagesTitleFallback } from '@/content/languages';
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

/** "We Speak Your Language" band (Home + Services) — #F1F1F1 background, Poppins 36 heading. */
export async function LanguagesSection() {
    const languagesTitle = await getPageSection('shared', 'languagesTitle', languagesTitleFallback);
    return (
        <section className='bg-surface-alt py-16 lg:py-20'>
            <Container>
                <Reveal className='mb-10 lg:mb-12'>
                    <Heading variant='h2-alt' tone='ink' className='text-center'>
                        {languagesTitle}
                    </Heading>
                </Reveal>
                <LanguagePillsGrid />
            </Container>
        </section>
    );
}
