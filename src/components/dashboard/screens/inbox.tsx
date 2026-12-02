'use client';

import { type ReactNode, useEffect, useState } from 'react';

import { Download, ExternalLink, Inbox, Mail, Paperclip, RotateCw, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { ApiError, api, assetUrl, downloadFile, errorMessage } from '@/lib/admin-api/client';
import {
    type CareerEnquiry,
    type ContactMessage,
    type FormSubmission,
    STATUS_LABEL,
    type SubmissionStatus
} from '@/lib/admin-api/types';
import { useDebounced, useQuery } from '@/lib/admin-api/use-query';
import { cn } from '@/lib/utils';

import { useConfirm } from '../confirm';
import { type Column, DataTable } from '../data-table';
import { Drawer } from '../drawer';
import { SelectField, TextAreaField } from '../fields';
import { useShellData } from '../shell/shell';
import {
    Badge,
    EmptyState,
    ErrorState,
    ListSkeleton,
    PageHeader,
    Pagination,
    SearchInput,
    Spinner,
    StatusBadge,
    Tabs,
    Toolbar,
    formatBytes,
    formatDate
} from '../ui';

export type InboxRow = FormSubmission | ContactMessage | CareerEnquiry;

const LIMIT = 25;
const STATUSES = Object.keys(STATUS_LABEL) as SubmissionStatus[];

const mailto = (email: string) => (
    <a href={`mailto:${email}`} className='text-link hover:underline'>
        {email}
    </a>
);

function Detail({ label, children }: Readonly<{ label: string; children: ReactNode }>) {
    return (
        <div className='border-b border-dash-line py-3 last:border-0'>
            <dt className='text-xs font-medium tracking-wide text-ink-muted uppercase'>{label}</dt>
            <dd className='mt-1 text-sm break-words whitespace-pre-wrap text-ink'>{children || '-'}</dd>
        </div>
    );
}

function AttachmentLink({ row }: Readonly<{ row: InboxRow }>) {
    if (!row.attachment?.url) return null;
    return (
        <Detail label='Attachment'>
            <a
                href={assetUrl(row.attachment.url)}
                target='_blank'
                rel='noreferrer'
                download={row.attachment.name}
                className='inline-flex items-center gap-2 rounded-lg border border-dash-line px-3 py-2 text-navy hover:bg-navy-soft'>
                <Paperclip className='size-4' aria-hidden='true' />
                {row.attachment.name} ({formatBytes(row.attachment.size)})
                <Download className='size-4' aria-hidden='true' />
            </a>
        </Detail>
    );
}

export function RowDetails({ row, onResend }: Readonly<{ row: InboxRow; onResend?: () => void }>) {
    if ('fields' in row) {
        return (
            <dl>
                <Detail label='Form'>{row.formName}</Detail>
                {row.fields.map((f) => (
                    <Detail key={f.key} label={f.label}>
                        {f.type === 'email' || /email/i.test(f.key) ? mailto(f.value) : f.value}
                    </Detail>
                ))}
                <AttachmentLink row={row} />
                <Detail label='Received'>{formatDate(row.createdAt, true)}</Detail>
                <Detail label='Page'>{row.pageUrl}</Detail>
                <Detail label='Webhook'>
                    <span className='inline-flex flex-wrap items-center gap-2'>
                        <Badge
                            tone={
                                row.webhook?.status === 'sent'
                                    ? 'success'
                                    : row.webhook?.status === 'failed'
                                      ? 'danger'
                                      : 'neutral'
                            }>
                            {row.webhook?.status ?? 'skipped'}
                        </Badge>
                        {row.webhook?.error ? <span className='text-xs text-crimson'>{row.webhook.error}</span> : null}
                        {onResend ? (
                            <Button size='dash' variant='outline' onClick={onResend}>
                                <RotateCw className='size-4' /> Resend
                            </Button>
                        ) : null}
                    </span>
                </Detail>
            </dl>
        );
    }
    if ('subject' in row) {
        return (
            <dl>
                <Detail label='Name'>{row.fullName}</Detail>
                <Detail label='Email'>{mailto(row.email)}</Detail>
                <Detail label='Phone'>{row.phone}</Detail>
                <Detail label='Subject'>{row.subject}</Detail>
                <Detail label='Message'>{row.message}</Detail>
                <Detail label='Received'>{formatDate(row.createdAt, true)}</Detail>
                <Detail label='Page'>{row.pageUrl}</Detail>
            </dl>
        );
    }
    return (
        <dl>
            <Detail label='Name'>{row.fullName}</Detail>
            <Detail label='Email'>{mailto(row.email)}</Detail>
            <Detail label='Phone'>{row.phone}</Detail>
            <Detail label='Position'>{row.position}</Detail>
            <Detail label='Experience'>{row.experience}</Detail>
            <Detail label='Message'>{row.message}</Detail>
            {row.cvUrl ? (
                <Detail label='CV link'>
                    <a
                        href={row.cvUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-1 text-link hover:underline'>
                        {row.cvUrl} <ExternalLink className='size-3.5' />
                    </a>
                </Detail>
            ) : null}
            <AttachmentLink row={row} />
            <Detail label='Received'>{formatDate(row.createdAt, true)}</Detail>
        </dl>
    );
}

interface InboxProps {
    /** e.g. /admin/contacts */
    endpoint: string;
    title: string;
    subtitle: string;
    exportName: string;
    searchPlaceholder: string;
    /** Extra query params (formKey). */
    extraQuery?: Record<string, string>;
    columns: Column<InboxRow>[];
    /** Sentence for the delete confirmation, e.g. "this message". */
    noun: string;
    actions?: ReactNode;
    headerExtra?: ReactNode;
    /** Row label shown in the drawer title. */
    drawerTitle: (row: InboxRow) => string;
    canResend?: boolean;
}

/** Shared list + detail drawer for contact messages, career enquiries and form submissions. */
export function InboxScreen({
    endpoint,
    title,
    subtitle,
    exportName,
    searchPlaceholder,
    extraQuery,
    columns,
    noun,
    actions,
    headerExtra,
    drawerTitle,
    canResend
}: Readonly<InboxProps>) {
    const confirm = useConfirm();
    const { reloadStats } = useShellData();
    const [status, setStatus] = useState<'' | SubmissionStatus>('');
    const [unread, setUnread] = useState(false);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<string[]>([]);
    const [openId, setOpenId] = useState<string | null>(null);
    const [exporting, setExporting] = useState(false);
    const debounced = useDebounced(search);
    const query = { ...extraQuery, status, unread: unread ? 'true' : '', search: debounced, page, limit: LIMIT };
    const { data, meta, loading, error, refetch, setData } = useQuery<InboxRow[]>(endpoint, query);
    const open = data?.find((r) => r._id === openId) ?? null;

    const [draftStatus, setDraftStatus] = useState<SubmissionStatus>('new');
    const [draftNotes, setDraftNotes] = useState('');
    const [saving, setSaving] = useState(false);

    const patchRow = (updated: InboxRow) =>
        setData((rows) => rows?.map((r) => (r._id === updated._id ? updated : r)) ?? null);

    // Opening a row marks it read and loads its triage fields into the drawer.
    useEffect(() => {
        if (!open) return;
        setDraftStatus(open.status);
        setDraftNotes(open.adminNotes ?? '');
        if (!open.isRead) {
            api.patch<InboxRow>(`${endpoint}/${open._id}`, { isRead: true })
                .then((r) => {
                    patchRow(r.data);
                    reloadStats();
                })
                .catch(() => undefined);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps -- only when a different row opens
    }, [openId]);

    const saveTriage = async () => {
        if (!open) return;
        setSaving(true);
        try {
            const r = await api.patch<InboxRow>(`${endpoint}/${open._id}`, {
                status: draftStatus,
                adminNotes: draftNotes
            });
            patchRow(r.data);
            toast.success('Saved');
            reloadStats();
        } catch (e) {
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    const remove = async (ids: string[]) => {
        if (
            !(await confirm({
                title: ids.length > 1 ? `Delete ${ids.length} items?` : `Delete ${noun}?`,
                description: 'Attachments are deleted too. This cannot be undone.',
                danger: true
            }))
        )
            return;
        try {
            if (ids.length === 1 && ids[0]) await api.delete(`${endpoint}/${ids[0]}`);
            else await api.post(`${endpoint}/bulk-delete`, { ids });
            toast.success('Deleted');
            setOpenId(null);
            setSelected([]);
            refetch();
            reloadStats();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const bulk = async (update: { isRead?: boolean; status?: SubmissionStatus }) => {
        try {
            await api.patch(`${endpoint}/bulk`, { ids: selected, update });
            toast.success('Updated');
            setSelected([]);
            refetch();
            reloadStats();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const exportCsv = async () => {
        setExporting(true);
        try {
            await downloadFile(`${endpoint}/export.csv`, `${exportName}.csv`, { ...extraQuery, status });
        } catch (e) {
            toast.error(errorMessage(e));
        } finally {
            setExporting(false);
        }
    };

    const resend = async () => {
        if (!open) return;
        try {
            const r = await api.post<FormSubmission['webhook']>(`${endpoint}/${open._id}/resend`);
            toast.success(`Webhook ${r.data?.status ?? 'attempted'}`);
            refetch();
        } catch (e) {
            toast.error(e instanceof ApiError ? e.message : 'Resend failed');
        }
    };

    const unreadCount = (meta?.unread as number | undefined) ?? 0;
    const allColumns: Column<InboxRow>[] = [
        ...columns,
        { key: 'status', header: 'Status', cell: (r) => <StatusBadge status={r.status} /> },
        { key: 'received', header: 'Received', cell: (r) => formatDate(r.createdAt, true), hideOnMobile: false }
    ];

    return (
        <>
            {headerExtra}
            <PageHeader
                title={title}
                subtitle={subtitle}
                meta={unreadCount ? <Badge tone='coral'>{unreadCount} unread</Badge> : null}
                actions={
                    <>
                        {actions}
                        <Button size='dash' variant='outline' disabled={exporting} onClick={() => void exportCsv()}>
                            {exporting ? <Spinner className='size-4' /> : <Download className='size-4' />}
                            Export CSV
                        </Button>
                    </>
                }
            />
            <Toolbar>
                <Tabs<'' | SubmissionStatus>
                    value={status}
                    onChange={(v) => {
                        setStatus(v);
                        setPage(1);
                    }}
                    items={[
                        { value: '', label: 'All' },
                        ...STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))
                    ]}
                />
                <SearchInput
                    value={search}
                    onChange={(v) => {
                        setSearch(v);
                        setPage(1);
                    }}
                    placeholder={searchPlaceholder}
                    className='sm:ml-auto'
                />
                <label className='flex items-center gap-2 text-sm text-ink'>
                    <input
                        type='checkbox'
                        checked={unread}
                        onChange={(e) => {
                            setUnread(e.target.checked);
                            setPage(1);
                        }}
                        className='size-4 accent-navy'
                    />
                    Unread only
                </label>
            </Toolbar>

            {selected.length ? (
                <div className='mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-navy/20 bg-navy-soft px-4 py-2.5'>
                    <span className='text-sm font-medium text-navy'>{selected.length} selected</span>
                    <Button size='dash' variant='outline' onClick={() => void bulk({ isRead: true })}>
                        Mark read
                    </Button>
                    <Button size='dash' variant='outline' onClick={() => void bulk({ status: 'in_progress' })}>
                        In progress
                    </Button>
                    <Button size='dash' variant='outline' onClick={() => void bulk({ status: 'closed' })}>
                        Close
                    </Button>
                    <Button size='dash' variant='outline' onClick={() => void bulk({ status: 'spam' })}>
                        Spam
                    </Button>
                    <Button size='dash' variant='dangerSoft' onClick={() => void remove(selected)}>
                        <Trash2 className='size-4' /> Delete
                    </Button>
                    <Button size='dash' variant='ghost' onClick={() => setSelected([])}>
                        Clear
                    </Button>
                </div>
            ) : null}

            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton />
            ) : data?.length ? (
                <>
                    <DataTable
                        columns={allColumns}
                        rows={data}
                        rowKey={(r) => r._id}
                        onRowClick={(r) => setOpenId(r._id)}
                        rowClassName={(r) => cn(!r.isRead && 'bg-coral-soft/30 font-medium')}
                        selection={{ selected, onChange: setSelected }}
                    />
                    <Pagination
                        page={meta?.page ?? 1}
                        totalPages={meta?.totalPages ?? 1}
                        total={meta?.total ?? 0}
                        limit={LIMIT}
                        onChange={setPage}
                    />
                </>
            ) : (
                <EmptyState icon={Inbox} title='Nothing here' description='No entries match the current filters.' />
            )}

            <Drawer
                open={open !== null}
                onClose={() => setOpenId(null)}
                title={open ? drawerTitle(open) : ''}
                description={open ? `Received ${formatDate(open.createdAt, true)}` : ''}
                wide
                footer={
                    open ? (
                        <>
                            <Button
                                size='dash'
                                variant='dangerSoft'
                                className='mr-auto'
                                onClick={() => void remove([open._id])}>
                                <Trash2 className='size-4' /> Delete
                            </Button>
                            <Button size='dash' variant='outline' onClick={() => setOpenId(null)}>
                                Close
                            </Button>
                            <Button size='dash' variant='navy' disabled={saving} onClick={() => void saveTriage()}>
                                {saving ? <Spinner className='size-4 text-white' /> : null}
                                Save
                            </Button>
                        </>
                    ) : null
                }>
                {open ? (
                    <>
                        <RowDetails row={open} onResend={canResend ? () => void resend() : undefined} />
                        <div className='mt-5 grid gap-4 rounded-xl bg-dash-bg p-4'>
                            <SelectField
                                label='Status'
                                value={draftStatus}
                                options={STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
                                onChange={(e) => setDraftStatus(e.target.value as SubmissionStatus)}
                            />
                            <TextAreaField
                                label='Internal notes'
                                rows={4}
                                value={draftNotes}
                                hint='Only visible to dashboard users.'
                                onChange={(e) => setDraftNotes(e.target.value)}
                            />
                            <p className='flex items-center gap-1 text-xs text-ink-muted'>
                                <Mail className='size-3.5' aria-hidden='true' />
                                Opening an entry marks it as read.
                            </p>
                        </div>
                    </>
                ) : null}
            </Drawer>
        </>
    );
}

export const nameColumn = (render: (row: InboxRow) => { title: string; sub?: string }): Column<InboxRow> => ({
    key: 'name',
    header: 'From',
    className: 'min-w-[14rem]',
    cell: (r) => {
        const { title, sub } = render(r);
        return (
            <span className='block min-w-0'>
                <span className='flex items-center gap-2'>
                    {!r.isRead ? <span className='size-2 shrink-0 rounded-full bg-coral' aria-label='Unread' /> : null}
                    <span className='truncate text-ink'>{title}</span>
                </span>
                {sub ? <span className='block truncate text-xs font-normal text-ink-muted'>{sub}</span> : null}
            </span>
        );
    }
});
