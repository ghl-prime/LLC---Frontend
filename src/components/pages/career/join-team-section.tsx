import { Container } from '@/components/layout/container';
import { Reveal, stagger } from '@/components/motion';
import { ContactInfoCard } from '@/components/shared/contact-info-card';
import { Heading, Text } from '@/components/shared/typography';
import { careerContactCard as careerContactCardFallback, joinTeam as joinTeamFallback } from '@/content/career';
import { contactLines, getPageSection, getSiteConfig, hoursLines } from '@/lib/api';

/** Live bullet: navy ring with a filled centre (21px). */
function RingBullet() {
    return (
        <svg viewBox='0 0 24 24' className='size-[21px] shrink-0 fill-navy' aria-hidden='true' focusable='false'>
            <circle cx='12' cy='12' r='5' />
            <path d='m12 2a10 10 0 1 0 10 10 10 10 0 0 0 -10-10zm0 17a7 7 0 1 1 7-7 7 7 0 0 1 -7 7z' />
        </svg>
    );
}

/** The live HR-box glyphs (navy phone handset / WhatsApp square), drawn at 20px. */
function HrGlyph({ icon }: { icon: 'phone' | 'whatsapp' }) {
    return icon === 'phone' ? (
        <svg viewBox='0 0 16 17' className='size-5 shrink-0 fill-navy' aria-hidden='true' focusable='false'>
            <path d='M15.1393 11.5824C15.3829 11.7042 15.5657 11.9784 15.5657 12.283C15.5657 12.3134 15.5657 12.3744 15.5657 12.4353L14.8346 15.6032C14.7433 15.9383 14.4691 16.1515 14.134 16.1515C6.30548 16.1515 0 9.84606 0 2.01752C0 1.68245 0.213229 1.40829 0.548303 1.31691L3.71627 0.585839C3.7772 0.585839 3.83812 0.555378 3.86858 0.555378C4.17319 0.555378 4.44735 0.738146 4.56919 1.0123L6.03133 4.42396C6.06179 4.51534 6.09225 4.60673 6.09225 4.69811C6.09225 4.9418 5.97041 5.15503 5.8181 5.27687L3.95996 6.79994C5.08703 9.17592 6.97563 11.0645 9.35161 12.1916L10.8747 10.3334C10.9965 10.1811 11.2097 10.0593 11.423 10.0593C11.5448 10.0593 11.6362 10.0898 11.7276 10.1202L15.1393 11.5824Z' />
        </svg>
    ) : (
        <svg viewBox='0 0 16 20' className='size-5 shrink-0 fill-navy' aria-hidden='true' focusable='false'>
            <path d='M8 5.24274C5.40357 5.24274 3.29286 7.35345 3.28929 9.94988C3.28929 10.8392 3.53929 11.707 4.01071 12.4535L4.12143 12.632L3.64643 14.3677L5.42857 13.8999L5.6 14.0035C6.32143 14.432 7.15 14.6606 7.99643 14.6606H8C10.5929 14.6606 12.7607 12.5499 12.7607 9.95345C12.7607 8.69631 12.2179 7.51416 11.3286 6.62488C10.4357 5.73202 9.25714 5.24274 8 5.24274ZM10.7679 11.9713C10.65 12.3035 10.0857 12.6034 9.81429 12.6427C9.36429 12.7106 9.01429 12.6749 8.11786 12.2892C6.7 11.6749 5.77143 10.2463 5.7 10.1534C5.62857 10.0606 5.12143 9.38559 5.12143 8.68916C5.12143 7.99274 5.48571 7.64988 5.61786 7.50702C5.74643 7.36416 5.9 7.32845 5.99643 7.32845C6.08929 7.32845 6.18571 7.32845 6.26786 7.33202C6.35357 7.33559 6.47143 7.29988 6.58571 7.57488C6.70357 7.85702 6.98571 8.55345 7.02143 8.62488C7.05714 8.69631 7.08214 8.77845 7.03214 8.87131C6.76071 9.41416 6.47143 9.39274 6.61786 9.64274C7.16429 10.582 7.71071 10.907 8.54286 11.3249C8.68571 11.3963 8.76786 11.3856 8.85 11.2892C8.93214 11.1963 9.20357 10.8749 9.29643 10.7356C9.38929 10.5927 9.48571 10.6177 9.61429 10.6642C9.74286 10.7106 10.4393 11.0534 10.5821 11.1249C10.725 11.1963 10.8179 11.232 10.8536 11.2892C10.8857 11.357 10.8857 11.6427 10.7679 11.9713ZM14.2857 1.99988H1.71429C0.767857 1.99988 0 2.76774 0 3.71416V16.2856C0 17.232 0.767857 17.9999 1.71429 17.9999H14.2857C15.2321 17.9999 16 17.232 16 16.2856V3.71416C16 2.76774 15.2321 1.99988 14.2857 1.99988ZM7.99643 15.6142C7.04643 15.6142 6.11429 15.3749 5.28929 14.9249L2.28571 15.7142L3.08929 12.7784C2.59286 11.9213 2.33214 10.9463 2.33214 9.94631C2.33571 6.82488 4.875 4.28559 7.99643 4.28559C9.51071 4.28559 10.9321 4.87488 12.0036 5.94631C13.0714 7.01774 13.7143 8.43916 13.7143 9.95345C13.7143 13.0749 11.1179 15.6142 7.99643 15.6142Z' />
        </svg>
    );
}

/**
 * Live "Join Our Growing Team" row: navy contact card (342px) beside a 620px outlined panel with the pitch, ring
 * bullets and the rounded HR-contact strip.
 */
export async function JoinTeamSection() {
    const [site, cardCopy, joinTeam] = await Promise.all([
        getSiteConfig(),
        getPageSection('career', 'careerContactCard', careerContactCardFallback),
        getPageSection('career', 'joinTeam', joinTeamFallback)
    ]);
    const careerContactCard = { ...cardCopy, details: contactLines(site), hours: hoursLines(site) };
    return (
        <section className='bg-surface py-14 lg:py-20'>
            <Container>
                <div className='flex flex-col gap-5 lg:flex-row lg:justify-center lg:p-2.5'>
                    <Reveal animation='fadeInLeft' className='flex lg:w-[342px] lg:shrink-0'>
                        <ContactInfoCard {...careerContactCard} className='w-full' />
                    </Reveal>

                    <Reveal animation='fadeInRight' delay={stagger(1)} className='lg:w-[775px]'>
                        <div className='rounded-lg border border-surface-alt p-2.5 lg:w-4/5'>
                            <Heading variant='h2' tone='navy'>
                                {joinTeam.title}
                            </Heading>
                            <div className='mt-[25px] border-t border-footer-text pt-3'>
                                <Text>{joinTeam.text}</Text>
                            </div>
                            <ul className='mt-[25px] flex flex-col gap-2.5'>
                                {joinTeam.perks.map((perk) => (
                                    <li key={perk} className='flex items-center gap-2.5'>
                                        <RingBullet />
                                        <Text as='span'>{perk}</Text>
                                    </li>
                                ))}
                            </ul>
                            <div className='mt-[25px] flex flex-col gap-2 rounded-lg border border-footer-text px-3 py-3 sm:flex-row sm:items-center sm:justify-center sm:gap-6 sm:py-0'>
                                <Text tone='ink' className='sm:max-w-[229px]'>
                                    {joinTeam.hrPrompt}
                                </Text>
                                <ul className='flex flex-wrap items-center gap-y-2 sm:shrink-0 sm:flex-nowrap'>
                                    {joinTeam.hrContacts.map(({ icon, label, href, ...rest }, index) => (
                                        <li key={href} className='flex items-center'>
                                            {index > 0 ? (
                                                <span
                                                    className='mx-2 hidden h-[26px] w-px bg-footer-text sm:block'
                                                    aria-hidden='true'
                                                />
                                            ) : null}
                                            <a
                                                href={href}
                                                {...('external' in rest && rest.external
                                                    ? { target: '_blank', rel: 'noopener noreferrer' }
                                                    : {})}
                                                aria-label={icon === 'whatsapp' ? `WhatsApp ${label}` : `Call ${label}`}
                                                className='flex items-center gap-2.5 text-ink-muted transition-colors duration-150 hover:text-navy'>
                                                <HrGlyph icon={icon} />
                                                <span className='type-body tabular-nums'>{label}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
