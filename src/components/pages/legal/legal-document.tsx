import { Container } from '@/components/layout/container';
import { Heading } from '@/components/shared/typography';
import type { LegalBlock as LegalBlockData, LegalDocumentContent } from '@/content/legal';
import { cn } from '@/lib/utils';

import { LegalBlock } from './legal-block';

interface LegalDocumentProps {
    content: LegalDocumentContent;
}

/** Body text roles: the Privacy page runs 16px, the Cookies/Disclaimer pages 18px (16px on phones). */
const bodyClass = {
    compact: 'type-small lg:type-body',
    comfortable: 'type-body md:type-lead-md'
} as const;

/** Gap below a group of blocks, as measured on the live pages (lists and tables sit slightly tighter). */
const gapClass = {
    compact: { default: 'mb-6 lg:mb-7', list: 'mb-6 lg:mb-7', table: 'mb-6', embed: 'mb-6 lg:mb-7' },
    comfortable: {
        default: 'mb-7 md:mb-[31.5px]',
        list: 'mb-6 md:mb-[27px]',
        table: 'mb-6 md:mb-[27px]',
        embed: 'mb-7 md:mb-[31.5px]'
    }
} as const;

/** Blocks flagged `joinPrev` continue the previous block (the live pages use `<br>` there), so they share a group. */
function groupBlocks(blocks: LegalBlockData[]) {
    const groups: LegalBlockData[][] = [];
    for (const block of blocks) {
        const last = groups[groups.length - 1];
        if (block.joinPrev && last) last.push(block);
        else groups.push([block]);
    }
    return groups;
}

function gapFor(size: LegalDocumentContent['bodySize'], group: LegalBlockData[]) {
    const kind = group[group.length - 1].type;
    const gaps = gapClass[size];
    if (kind === 'list') return gaps.list;
    if (kind === 'table') return gaps.table;
    if (kind === 'embed') return gaps.embed;
    return gaps.default;
}

/**
 * Long-form legal text on a plain white page (live: a single boxed Elementor text widget - no banner). Cookies and
 * Disclaimer show a centred navy title above the text; the Privacy Policy starts straight with its first line.
 */
export function LegalDocument({ content }: LegalDocumentProps) {
    const { title, titleStyle, bodySize, blocks } = content;

    return (
        <section
            className={cn(
                titleStyle === 'hidden' && 'pt-15 lg:pt-5',
                titleStyle === 'medium' && 'pt-10',
                titleStyle === 'large' && 'pt-10 pb-7.5 lg:pb-10'
            )}>
            <Container>
                {titleStyle === 'hidden' ? <h1 className='sr-only'>{title}</h1> : null}
                {titleStyle === 'medium' ? (
                    <div className='mb-10 py-5'>
                        <Heading as='h1' variant='h2-sm' className='text-center'>
                            {title}
                        </Heading>
                    </div>
                ) : null}
                {titleStyle === 'large' ? (
                    <Heading as='h1' variant='display' className='mb-7.5 text-center lg:leading-[1.3]'>
                        {title}
                    </Heading>
                ) : null}

                <div className={cn('text-text', bodyClass[bodySize])}>
                    {groupBlocks(blocks).map((group, index) => (
                        <div key={index} className={gapFor(bodySize, group)}>
                            {group.map((block, blockIndex) => (
                                <LegalBlock key={blockIndex} block={block} />
                            ))}
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
