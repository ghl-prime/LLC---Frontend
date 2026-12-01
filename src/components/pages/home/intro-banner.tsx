import { Container } from '@/components/layout/container';
import { Reveal } from '@/components/motion';
import { Heading } from '@/components/shared/typography';
import { homeIntroHeadline } from '@/content/home';

/** Page H1 under the video — SF Pro 36/50.4 600, navy, centred. */
export function IntroBanner() {
    return (
        <Reveal as='section' animation='zoomIn' className='bg-surface pt-10 pb-12 lg:pb-[100px]'>
            <Container>
                <Heading as='h1' variant='display' tone='navy' className='mx-auto max-w-[1110px] text-center'>
                    {homeIntroHeadline}
                </Heading>
            </Container>
        </Reveal>
    );
}
