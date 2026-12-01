import { recruitingTicker } from '@/content/career';

/**
 * Live "We Are recruiting!!!" carousel: a full-bleed row of 208×80 outlined cards (6px radius, #D9D9D9 hairline,
 * 30px apart), faded out at both edges. Rendered static for now (motion comes later); the row is offset so a card
 * edge lands where the live carousel's does at 1440px.
 */
export function RecruitingTicker() {
    return (
        <section aria-labelledby='recruiting-title' className='bg-surface pt-14 lg:pt-20'>
            <h2 id='recruiting-title' className='sr-only'>
                {recruitingTicker.label}
            </h2>
            <div className='overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] p-2.5'>
                <ul className='ml-[calc(50%-1542px)] flex w-max items-center gap-[30px] py-2.5' aria-hidden='true'>
                    {Array.from({ length: recruitingTicker.count }, (_, index) => (
                        <li
                            key={index}
                            className='flex h-20 w-52 shrink-0 items-center justify-center rounded-[6px] border border-footer-text p-2 text-center type-footer-heading text-navy'>
                            {recruitingTicker.label}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
