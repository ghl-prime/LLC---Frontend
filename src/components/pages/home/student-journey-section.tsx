import { Route } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
import { Eyebrow, Heading, Text } from '@/components/shared/typography';
import { studentJourney as studentJourneyFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

import { StudentJourneyRoute } from './student-journey-route';

/**
 * Student Journey: a deep-navy band where a coral route draws itself down the page as you scroll, from the
 * first enquiry to the first day on campus. Copy is editable in the admin (`home` → `studentJourney`).
 */
export async function StudentJourneySection() {
    const journey = await getPageSection('home', 'studentJourney', studentJourneyFallback);

    return (
        <section
            id='student-journey'
            className='relative isolate overflow-hidden bg-navy-dark py-20 text-white lg:py-28'>
            <div
                aria-hidden='true'
                className='absolute inset-0 -z-10 bg-[radial-gradient(60%_40%_at_15%_0%,rgba(255,101,117,0.16),transparent_70%),radial-gradient(50%_35%_at_90%_100%,rgba(32,50,106,0.9),transparent_70%)]'
            />
            <Container size='wide'>
                <Reveal as='header' className='mx-auto mb-16 max-w-2xl text-center lg:mb-24'>
                    <Eyebrow className='mx-auto mb-4 inline-flex w-fit items-center gap-2 rounded-[5px] bg-coral-soft px-3 py-1.5'>
                        <Route className='size-4' aria-hidden='true' />
                        {journey.eyebrow}
                    </Eyebrow>
                    <Heading as='h2' variant='h2' tone='white' balance>
                        {journey.title}
                    </Heading>
                    <Text tone='white-faint' pretty className='mx-auto mt-3 max-w-xl'>
                        {journey.description}
                    </Text>
                </Reveal>

                <StudentJourneyRoute journey={journey} />
            </Container>
        </section>
    );
}
