'use client';

import type { MouseEvent, ReactNode } from 'react';

import { cn } from '@/lib/utils';

export interface Column<T> {
    key: string;
    header: ReactNode;
    cell: (row: T) => ReactNode;
    /** Tailwind classes for the <th>/<td> (width, alignment). */
    className?: string;
    /** Hide the column on small screens (the mobile card keeps it unless `hideOnMobile`). */
    hideOnMobile?: boolean;
}

/**
 * Responsive table: a real table from `md` up, stacked cards below. `selection` adds a checkbox column
 * (ids of the selected rows) for bulk actions.
 */
export function DataTable<T>({
    columns,
    rows,
    rowKey,
    onRowClick,
    rowClassName,
    selection
}: Readonly<{
    columns: Column<T>[];
    rows: T[];
    rowKey: (row: T) => string;
    onRowClick?: (row: T) => void;
    rowClassName?: (row: T) => string | undefined;
    selection?: { selected: string[]; onChange: (ids: string[]) => void };
}>) {
    const allSelected = !!selection && rows.length > 0 && rows.every((r) => selection.selected.includes(rowKey(r)));
    const toggleAll = () => {
        if (!selection) return;
        selection.onChange(allSelected ? [] : rows.map(rowKey));
    };
    const toggle = (id: string) => {
        if (!selection) return;
        selection.onChange(
            selection.selected.includes(id) ? selection.selected.filter((s) => s !== id) : [...selection.selected, id]
        );
    };
    const interactive = (event: MouseEvent) => (event.target as HTMLElement).closest('a,button,input,label,select');

    return (
        <>
            <div className='hidden overflow-x-auto rounded-xl border border-dash-line bg-surface shadow-card md:block'>
                <table className='w-full min-w-[640px] border-collapse text-left'>
                    <thead>
                        <tr className='border-b border-dash-line bg-dash-bg text-xs font-medium tracking-wide text-ink-muted uppercase'>
                            {selection ? (
                                <th className='w-10 px-4 py-3'>
                                    <input
                                        type='checkbox'
                                        checked={allSelected}
                                        onChange={toggleAll}
                                        aria-label='Select all rows'
                                        className='size-4 accent-navy'
                                    />
                                </th>
                            ) : null}
                            {columns.map((column) => (
                                <th key={column.key} className={cn('px-4 py-3 font-medium', column.className)}>
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => {
                            const id = rowKey(row);
                            return (
                                <tr
                                    key={id}
                                    onClick={(event) => onRowClick && !interactive(event) && onRowClick(row)}
                                    className={cn(
                                        'border-b border-dash-line last:border-0',
                                        onRowClick && 'cursor-pointer hover:bg-dash-bg',
                                        selection?.selected.includes(id) && 'bg-navy-soft/50',
                                        rowClassName?.(row)
                                    )}>
                                    {selection ? (
                                        <td className='w-10 px-4 py-3'>
                                            <input
                                                type='checkbox'
                                                checked={selection.selected.includes(id)}
                                                onChange={() => toggle(id)}
                                                aria-label='Select row'
                                                className='size-4 accent-navy'
                                            />
                                        </td>
                                    ) : null}
                                    {columns.map((column) => (
                                        <td
                                            key={column.key}
                                            className={cn(
                                                'px-4 py-3 align-middle type-small text-ink',
                                                column.className
                                            )}>
                                            {column.cell(row)}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <ul className='flex flex-col gap-3 md:hidden'>
                {rows.map((row) => {
                    const id = rowKey(row);
                    return (
                        <li
                            key={id}
                            onClick={(event) => onRowClick && !interactive(event) && onRowClick(row)}
                            className={cn(
                                'rounded-xl border border-dash-line bg-surface p-4 shadow-card',
                                onRowClick && 'cursor-pointer',
                                rowClassName?.(row)
                            )}>
                            {selection ? (
                                <label className='mb-2 flex items-center gap-2 text-xs text-ink-muted'>
                                    <input
                                        type='checkbox'
                                        checked={selection.selected.includes(id)}
                                        onChange={() => toggle(id)}
                                        className='size-4 accent-navy'
                                    />
                                    Select
                                </label>
                            ) : null}
                            <dl className='flex flex-col gap-2'>
                                {columns
                                    .filter((c) => !c.hideOnMobile)
                                    .map((column, index) => (
                                        <div
                                            key={column.key}
                                            className={cn(index > 0 && 'flex items-start justify-between gap-3')}>
                                            {index > 0 ? (
                                                <dt className='shrink-0 text-xs text-ink-muted'>{column.header}</dt>
                                            ) : null}
                                            <dd
                                                className={cn(
                                                    'min-w-0 type-small text-ink',
                                                    index > 0 && 'text-right'
                                                )}>
                                                {column.cell(row)}
                                            </dd>
                                        </div>
                                    ))}
                            </dl>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}
