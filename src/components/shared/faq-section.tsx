import { ChevronRight, Minus, Plus } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Heading, Text } from '@/components/shared/typography';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Faq } from '@/types';

interface FaqSectionProps {
    title: string;
    items: ReadonlyArray<Faq>;
}

/**
 * Live FAQ (EA advanced accordion): full 1160px list of flush grey rows; the open row turns dark grey with white
 * text, swaps plus → minus and rotates the chevron, and its answer sits in a white bordered panel.
 */
export function FaqSection({ title, items }: FaqSectionProps) {
    return (
        <section className='bg-surface pb-[50px]'>
            <Container>
                <Heading variant='h2-sm' className='text-center'>
                    {title}
                </Heading>
                <Accordion type='single' collapsible className='mt-5'>
                    {items.map((item, index) => (
                        <AccordionItem key={item.question} value={`faq-${index}`}>
                            <AccordionTrigger className='min-h-[50px] border border-ink/[0.02] bg-surface-alt p-[15px] text-ink/90 transition-colors duration-150 data-[state=open]:bg-ink/80 data-[state=open]:text-white'>
                                <span className='flex items-center gap-5'>
                                    <Plus
                                        className='size-4 shrink-0 group-data-[state=open]:hidden'
                                        strokeWidth={3.5}
                                        aria-hidden='true'
                                    />
                                    <Minus
                                        className='hidden size-4 shrink-0 group-data-[state=open]:block'
                                        strokeWidth={3.5}
                                        aria-hidden='true'
                                    />
                                    <span className='type-h5 leading-4'>{item.question}</span>
                                </span>
                                <ChevronRight
                                    className='size-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90'
                                    strokeWidth={3}
                                    aria-hidden='true'
                                />
                            </AccordionTrigger>
                            <AccordionContent className='border border-line bg-surface px-[15px] pt-[15px] pb-[43px]'>
                                <Text tone='inherit' className='text-ink/90'>
                                    {item.answer}
                                </Text>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </Container>
        </section>
    );
}
