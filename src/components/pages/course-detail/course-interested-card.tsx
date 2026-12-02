import Link from 'next/link';

import { Heading } from '@/components/shared/typography';
import { Button } from '@/components/ui/button';
import { courseDetailPage as courseDetailPageFallback } from '@/content/courses';
import { getPageSection } from '@/lib/api';

import { CourseRichText } from './course-rich-text';

/** Live grey "Interested in this course?" box under the tabs: Apply Now (coral) + Contact us (grey outline). */
export async function CourseInterestedCard() {
    const { interested, applyCta, contactCta } = await getPageSection(
        'course-detail',
        'courseDetailPage',
        courseDetailPageFallback
    );
    return (
        <div className='flex flex-col rounded-lg bg-surface-alt p-3'>
            <Heading variant='h2-sm' tone='navy'>
                {interested.title}
            </Heading>
            <CourseRichText content={interested.description} className='mt-6 border-t border-footer-text pt-3' />
            <div className='flex flex-wrap gap-4 p-2.5 sm:gap-0'>
                <div className='sm:w-[212px]'>
                    <Button asChild size='lg' className='h-10 rounded-md type-nav leading-4'>
                        <Link href={applyCta.href}>{applyCta.label}</Link>
                    </Button>
                </div>
                <Button
                    asChild
                    size='lg'
                    variant='soft'
                    className='h-[42px] rounded-md border-ink-muted/55 bg-surface-alt type-nav leading-4 text-ink-muted/60 hover:border-navy hover:bg-surface-alt hover:text-navy'>
                    <Link href={contactCta.href}>{contactCta.label}</Link>
                </Button>
            </div>
        </div>
    );
}
