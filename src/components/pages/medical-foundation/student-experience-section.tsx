import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { studentExperience as studentExperienceFallback } from '@/content/medical-foundation';
import { getPageSection } from '@/lib/api';

import { SplitIntro } from './split-intro';

/** "Student Experience": split intro and two columns of outlined check-list rows. */
export async function StudentExperienceSection() {
    const studentExperience = await getPageSection(
        'medical-foundation',
        'studentExperience',
        studentExperienceFallback
    );
    return (
        <section className='bg-surface py-20 lg:py-[110px]'>
            <Container>
                <SplitIntro
                    eyebrow={studentExperience.eyebrow}
                    title={studentExperience.title}
                    description={studentExperience.description}
                />
                <div className='mt-[60px] grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-[68px] lg:px-2.5'>
                    {studentExperience.columns.map((column, columnIndex) => (
                        <div key={column.title}>
                            <Reveal delay={stagger(columnIndex)}>
                                <h3 className='type-lead text-navy'>{column.title}</h3>
                            </Reveal>
                            <ul className='mt-[30px] flex flex-col gap-3'>
                                {column.items.map((item, index) => (
                                    <Reveal
                                        key={item}
                                        as='li'
                                        distance={20}
                                        delay={stagger(columnIndex) + stagger(index, undefined, 0.05)}
                                        className='flex items-center gap-1 rounded-lg border border-line p-2.5 type-small text-ink'>
                                        <IconImage src={studentExperience.checkIcon} size={14} />
                                        {item}
                                    </Reveal>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
