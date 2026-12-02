import { homeHero as homeHeroFallback } from '@/content/home';
import { getPageSection } from '@/lib/api';

import { HeroVideo } from './hero-video';

/** Full-bleed intro video (1440×855 on desktop), exactly as the live Home page. */
export async function HeroSection() {
    const homeHero = await getPageSection('home', 'homeHero', homeHeroFallback);
    return (
        <section className='relative aspect-video w-full overflow-hidden bg-black lg:aspect-auto lg:h-[855px]'>
            <HeroVideo src={homeHero.videoSrc} poster={homeHero.poster.src} unmuteLabel={homeHero.unmuteLabel} />
        </section>
    );
}
