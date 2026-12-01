import { Container } from '@/components/layout/container';
import { IconImage } from '@/components/shared/icon-image';
import { studentExperience } from '@/content/medical-foundation';

import { SplitIntro } from './split-intro';

/** "Student Experience": split intro and two columns of outlined check-list rows. */
export function StudentExperienceSection() {
    return (
        <section className='bg-surface py-20 lg:py-[110px]'>
            <Container>
                <SplitIntro
                    eyebrow={studentExperience.eyebrow}
                    title={studentExperience.title}
                    description={studentExperience.description}
                />
                <div className='mt-[60px] grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-[68px] lg:px-2.5'>
                    {studentExperience.columns.map((column) => (
                        <div key={column.title}>
                            <h3 className='type-lead text-navy'>{column.title}</h3>
                            <ul className='mt-[30px] flex flex-col gap-3'>
                                {column.items.map((item) => (
                                    <li
                                        key={item}
                                        className='flex items-center gap-1 rounded-lg border border-line p-2.5 type-small text-ink'>
                                        <IconImage src={studentExperience.checkIcon} size={14} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
