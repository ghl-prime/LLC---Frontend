import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { Heading, Text } from '@/components/shared/typography';
import {
    ifyApplicationForm as ifyApplicationFormFallback,
    ifyApplicationFormMeta as ifyApplicationFormMetaFallback,
    ifyApplicationIntro as ifyApplicationIntroFallback
} from '@/content/international-foundation-year-application';
import { getPageSection } from '@/lib/api';

import { ApplicationForm } from './application-form';

/** "Application Form" intro + the form card (live: 90px section padding, 800px card on white). */
export async function ApplicationFormSection() {
    const slug = 'international-foundation-year-application';
    const [ifyApplicationIntro, form, meta] = await Promise.all([
        getPageSection(slug, 'ifyApplicationIntro', ifyApplicationIntroFallback),
        getPageSection(slug, 'ifyApplicationForm', ifyApplicationFormFallback),
        getPageSection(slug, 'ifyApplicationFormMeta', ifyApplicationFormMetaFallback)
    ]);
    return (
        <section className='bg-surface py-16 lg:py-[90px]'>
            <Container>
                <div className='text-center'>
                    <Reveal>
                        <Heading variant='h2' className='text-navy-dark lg:leading-[42.5px]'>
                            {ifyApplicationIntro.title}
                        </Heading>
                    </Reveal>
                    <Reveal delay={stagger(1)}>
                        <Text variant='lead' className='mx-auto mt-6 max-w-[680px] lg:leading-[34px]'>
                            {ifyApplicationIntro.text}
                        </Text>
                    </Reveal>
                </div>
                <Reveal delay={stagger(2)} className='mx-auto mt-10 max-w-[800px] lg:mt-[60px]'>
                    <ApplicationForm copy={form} meta={meta} />
                </Reveal>
            </Container>
        </section>
    );
}
