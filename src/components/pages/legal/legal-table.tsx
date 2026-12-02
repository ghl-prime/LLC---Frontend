interface LegalTableProps {
    head: string[];
    rows: string[][];
}

const cellClass =
    'border-r border-b border-gray-300 px-3.5 py-2.5 text-left align-middle break-words lg:px-4 lg:py-[11.2px]';

/** Bordered table; scrolls inside its wrapper on narrow screens instead of widening the page. */
export function LegalTable({ head, rows }: LegalTableProps) {
    return (
        <div className='max-w-full overflow-x-auto'>
            <table className='w-full border-separate border-spacing-0 border-t border-l border-gray-300'>
                <thead>
                    <tr>
                        {head.map((cell) => (
                            <th key={cell} scope='col' className={`${cellClass} font-bold`}>
                                {cell}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row.join('|')}>
                            {row.map((cell) => (
                                <td key={cell} className={cellClass}>
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
