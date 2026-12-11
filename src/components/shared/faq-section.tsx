import { Phone, Plus } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { BrandGlyph } from '@/components/layout/social-icon';
import { Reveal, stagger } from '@/components/motion';
import { EyebrowPill, Heading, LlcCrest, Text } from '@/components/shared/typography';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';
import type { Faq } from '@/types';

interface FaqSectionProps {
    title: string;
    items: ReadonlyArray<Faq>;
    eyebrow?: string;
    description?: string;
}

const DEFAULT_EYEBROW = 'FAQs';
const DEFAULT_DESCRIPTION =
    'Quick answers about our free guidance, how we match you with a course and what happens when you apply.';

/** Navy "still have a question?" card with WhatsApp and phone. */
function ContactCard({ className }: { className?: string }) {
    return (
        <div className={cn('rounded-[12px] bg-navy p-6 text-white', className)}>
            <p className='font-heading text-lg font-semibold'>Still have a question?</p>
            <p className='mt-1 text-sm text-on-dark-muted'>Talk to an adviser, in your own language.</p>
            <ul className='mt-5 grid gap-2'>
                <li>
                    <a
                        href={siteConfig.whatsapp.href}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='group/contact flex items-center gap-3 rounded-[8px] bg-white/[0.08] p-3 transition-colors duration-200 hover:bg-white/[0.14] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none'>
                        <span className='flex size-9 items-center justify-center rounded-full bg-whatsapp-strong text-white'>
                            <BrandGlyph glyph='whatsapp' className='size-4.5' />
                        </span>
                        <span className='text-sm'>
                            <span className='block text-on-dark-muted'>WhatsApp</span>
                            <span className='block font-semibold tabular-nums'>{siteConfig.whatsapp.display}</span>
                        </span>
                    </a>
                </li>
                <li>
                    <a
                        href={siteConfig.phone.href}
                        className='flex items-center gap-3 rounded-[8px] bg-white/[0.08] p-3 transition-colors duration-200 hover:bg-white/[0.14] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none'>
                        <span className='flex size-9 items-center justify-center rounded-full bg-white text-navy'>
                            <Phone className='size-4' aria-hidden='true' />
                        </span>
                        <span className='text-sm'>
                            <span className='block text-on-dark-muted'>Call us</span>
                            <span className='block font-semibold tabular-nums'>{siteConfig.phone.display}</span>
                        </span>
                    </a>
                </li>
            </ul>
        </div>
    );
}

/**
 * FAQ: intro and a navy "still have a question?" card on the left (sticky on large screens); the questions on the
 * right as soft rows. The open row turns navy, its plus spins into a coral close mark and the answer fades in as it
 * expands. Rows reveal one after another on first view; reduced motion shows them at once.
 */
export function FaqSection({
    title,
    items,
    eyebrow = DEFAULT_EYEBROW,
    description = DEFAULT_DESCRIPTION
}: FaqSectionProps) {
    return (
        <section className='bg-surface py-16 lg:py-24'>
            <Container size='wide' className='grid gap-10 lg:grid-cols-12 lg:gap-16'>
                <div className='section-head lg:sticky lg:top-32 lg:col-span-4 lg:self-start'>
                    <EyebrowPill icon={<LlcCrest />}>{eyebrow}</EyebrowPill>
                    <Heading as='h2' variant='h2' balance className='mt-4'>
                        {title}
                    </Heading>
                    <Text variant='lead' pretty className='mt-3'>
                        {description}
                    </Text>

                    <ContactCard className='mt-8 hidden lg:block' />
                </div>

                <Accordion
                    type='single'
                    collapsible
                    defaultValue='faq-0'
                    className='grid content-start gap-3 lg:col-span-8'>
                    {items.map((item, index) => (
                        <Reveal key={item.question} delay={stagger(index)} distance={16}>
                            <AccordionItem
                                value={`faq-${index}`}
                                className='group/faq rounded-[12px] bg-surface-soft transition-colors duration-300 ease-card hover:bg-navy-soft *:data-[slot=accordion-content]:[animation-duration:420ms] *:data-[slot=accordion-content]:[animation-timing-function:cubic-bezier(0.2,0,0,1)] data-[state=open]:bg-navy motion-reduce:*:data-[slot=accordion-content]:animate-none'>
                                <AccordionTrigger className='rounded-[12px] px-5 py-5 font-heading text-[16px] leading-snug font-semibold text-navy transition-colors duration-300 group-data-[state=open]/faq:text-white focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 sm:px-6 sm:text-[17px]'>
                                    <span className='text-balance'>{item.question}</span>
                                    <span className='flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-navy transition-[rotate,background-color,color] duration-400 ease-card group-data-[state=open]/faq:rotate-45 motion-reduce:transition-none'>
                                        <Plus className='size-4' strokeWidth={2.5} aria-hidden='true' />
                                    </span>
                                </AccordionTrigger>
                                <AccordionContent className='px-5 pr-16 pb-6 text-[15px] leading-relaxed text-pretty text-on-dark-muted sm:px-6 sm:pr-20'>
                                    <p className='group-data-[state=closed]/faq:animate-out group-data-[state=closed]/faq:duration-200 group-data-[state=closed]/faq:fade-out-0 group-data-[state=open]/faq:animate-in group-data-[state=open]/faq:delay-100 group-data-[state=open]/faq:duration-400 group-data-[state=open]/faq:fade-in-0 group-data-[state=open]/faq:fill-mode-both group-data-[state=open]/faq:slide-in-from-top-2 motion-reduce:animate-none'>
                                        {item.answer}
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                        </Reveal>
                    ))}
                </Accordion>
                {/* On small screens the contact card follows the questions. */}
                <ContactCard className='lg:hidden' />
            </Container>
        </section>
    );
}
