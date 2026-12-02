import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
import { Heading } from '@/components/shared/typography';
import { homeIntroHeadline as homeIntroHeadlineFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

/** Page H1 under the video — SF Pro 36/50.4 600, navy, centred. */
export async function IntroBanner() {
    const homeIntroHeadline = await getPageSection('home', 'homeIntroHeadline', homeIntroHeadlineFallback);
    return (
        <section className='bg-surface pt-10 pb-12 lg:pb-[100px]'>
            <Container>
                <Reveal>
                    <Heading as='h1' variant='display' tone='navy' className='mx-auto max-w-[1110px] text-center'>
                        {homeIntroHeadline}
                    </Heading>
                </Reveal>
            </Container>
        </section>
    );
}
