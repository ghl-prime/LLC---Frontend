import Link from 'next/link';

import type { LegalBlock as LegalBlockData } from '@/content/legal';

import { LegalInlineContent, LegalLines } from './legal-lines';
import { LegalTable } from './legal-table';

/** Renders one typed content block. Spacing between blocks is handled by `LegalDocument`. */
export function LegalBlock({ block }: { block: LegalBlockData }) {
    switch (block.type) {
        case 'heading': {
            const Tag = block.level === 2 ? 'h2' : 'h3';
            return <Tag className='font-bold'>{block.text}</Tag>;
        }
        case 'paragraph':
            return (
                <p>
                    <LegalLines lines={block.lines} />
                </p>
            );
        case 'list':
            return block.marker === 'bullets' ? (
                <ul className='list-none'>
                    {block.items.map((item, index) => (
                        <li key={index} className="before:content-['•_']">
                            <LegalInlineContent content={item} />
                        </li>
                    ))}
                </ul>
            ) : (
                <ul className='ml-12 list-disc md:ml-13.5'>
                    {block.items.map((item, index) => (
                        <li key={index}>
                            <LegalInlineContent content={item} />
                        </li>
                    ))}
                </ul>
            );
        case 'table':
            return <LegalTable head={block.head} rows={block.rows} />;
        case 'embed':
            return (
                <blockquote className='mx-6 border-l-[5px] border-black/5 py-5 pl-5 md:mx-7.5'>
                    <Link href={block.href} className='type-lead text-link italic'>
                        {block.label}
                    </Link>
                </blockquote>
            );
    }
}
