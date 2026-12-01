import { Container } from '@/components/layout/container';
import { IconImage } from '@/components/shared/icon-image';
import { Button } from '@/components/ui/button';
import { ifyAlumni } from '@/content/international-foundation-year';

import { SectionIntro } from './section-intro';

/** "NCUK International Foundation Year alumni!" – centred copy and a coral call button. */
export function AlumniSection() {
    return (
        <section className='bg-surface-strong/35 py-16 lg:pt-[110px] lg:pb-[121px]'>
            <Container className='text-center'>
                <SectionIntro
                    title={ifyAlumni.title}
                    description={ifyAlumni.description}
                    descriptionClassName='max-w-[555px]'
                />
                <Button asChild size='cta' className='mt-[50px] gap-2.5 px-[30px]'>
                    <a href={ifyAlumni.cta.href}>
                        <IconImage src={ifyAlumni.phoneIconSrc} size={15} className='size-[15px]' />
                        {ifyAlumni.cta.label}
                    </a>
                </Button>
            </Container>
        </section>
    );
}
