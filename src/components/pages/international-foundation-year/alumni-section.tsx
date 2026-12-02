import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { IconImage } from '@/components/shared/icon-image';
import { Button } from '@/components/ui/button';
import { ifyAlumni as ifyAlumniFallback } from '@/content/international-foundation-year';
import { getPageSection } from '@/lib/api';

import { SectionIntro } from './section-intro';

/** "NCUK International Foundation Year alumni!" – centred copy and a coral call button. */
export async function AlumniSection() {
    const ifyAlumni = await getPageSection('international-foundation-year', 'ifyAlumni', ifyAlumniFallback);
    return (
        <section className='bg-surface-strong/35 py-16 lg:pt-[110px] lg:pb-[121px]'>
            <Container className='text-center'>
                <SectionIntro
                    title={ifyAlumni.title}
                    description={ifyAlumni.description}
                    descriptionClassName='max-w-[555px]'
                />
                <Reveal delay={stagger(2)} className='mt-[50px]'>
                    <Button asChild size='cta' className='gap-2.5 px-[30px]'>
                        <a href={ifyAlumni.cta.href}>
                            <IconImage src={ifyAlumni.phoneIconSrc} size={15} className='size-[15px]' />
                            {ifyAlumni.cta.label}
                        </a>
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}
