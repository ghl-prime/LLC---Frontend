import { homeHero } from '@/content/home';

import { HeroVideo } from './hero-video';

/** Full-bleed intro video (1440×855 on desktop), exactly as the live Home page. */
export function HeroSection() {
    return (
        <section className='relative aspect-video w-full overflow-hidden bg-black lg:aspect-auto lg:h-[855px]'>
            <HeroVideo src={homeHero.videoSrc} poster={homeHero.poster.src} unmuteLabel={homeHero.unmuteLabel} />
        </section>
    );
}
