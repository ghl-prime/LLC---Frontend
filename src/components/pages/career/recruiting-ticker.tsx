import { Marquee, Reveal } from '@/components/motion';
import { recruitingTicker as recruitingTickerFallback } from '@/content/career';
import { getPageSection } from '@/lib/api';

/** Live nested carousel `speed: 5000` with `autoplay_speed: 0` - one 238px card step every 5s, linear. */
const SECONDS_PER_CARD = 5;

/**
 * Live "We Are recruiting!!!" carousel: a full-bleed row of 208×80 outlined cards (6px radius, #D9D9D9 hairline,
 * 30px apart), faded out at both edges, scrolling continuously (pauses on hover) and fading up into view. The row
 * is offset so a card edge lands where the live carousel's does at 1440px.
 */
export async function RecruitingTicker() {
    const recruitingTicker = await getPageSection('career', 'recruitingTicker', recruitingTickerFallback);
    return (
        <section aria-labelledby='recruiting-title' className='bg-surface pt-14 lg:pt-20'>
            <h2 id='recruiting-title' className='sr-only'>
                {recruitingTicker.label}
            </h2>
            <Reveal className='overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] p-2.5'>
                <Marquee
                    decorative
                    duration={recruitingTicker.count * SECONDS_PER_CARD}
                    className='ml-[calc(50%-1542px)] py-2.5'
                    listClassName='flex items-center gap-[30px] pr-[30px]'>
                    {Array.from({ length: recruitingTicker.count }, (_, index) => (
                        <li
                            key={index}
                            className='flex h-20 w-52 shrink-0 items-center justify-center rounded-[6px] border border-footer-text p-2 text-center type-footer-heading text-navy'>
                            {recruitingTicker.label}
                        </li>
                    ))}
                </Marquee>
            </Reveal>
        </section>
    );
}
