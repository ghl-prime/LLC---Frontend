import { Container } from '@/components/layout/container';
import { Heading } from '@/components/shared/typography';
import { coursesPage as coursesPageFallback } from '@/content/courses';
import { getPageSection } from '@/lib/api';

/** Live intro band under the banner: coral eyebrow, two-line SF 34 heading, two centred grey lines. */
export async function CoursesIntroSection() {
    const { intro } = await getPageSection('courses', 'coursesPage', coursesPageFallback);
    const lines = intro.description.split(/(?<=\.)\s+/).map((line, index, all) =>
        // Live prints the first sentence without its full stop.
        index < all.length - 1 ? line.replace(/\.$/, '') : line
    );
    return (
        <section className='bg-surface pt-[60px]'>
            <Container>
                <div className='p-2.5 text-center'>
                    <p className='type-body font-semibold text-coral'>{intro.eyebrow}</p>
                    <Heading variant='h2' tone='ink' className='mx-auto mt-[7px] max-w-[420px]'>
                        {intro.title}
                    </Heading>
                    <div className='mt-[9px] flex flex-col gap-[3px]'>
                        {lines.map((line) => (
                            <p key={line} className='type-body text-ink-muted'>
                                {line}
                            </p>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
