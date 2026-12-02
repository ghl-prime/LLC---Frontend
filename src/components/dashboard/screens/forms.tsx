'use client';

import { useState } from 'react';

import Link from 'next/link';

import { ScrollText, Settings2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { ApiError, api, errorMessage } from '@/lib/admin-api/client';
import type { CareerEnquiry, ContactMessage, FormSubmission, FormSummary } from '@/lib/admin-api/types';
import { useQuery } from '@/lib/admin-api/use-query';

import { Modal } from '../drawer';
import { SwitchField, TextField } from '../fields';
import {
    BackLink,
    Badge,
    Card,
    CountBadge,
    EmptyState,
    ErrorState,
    ListSkeleton,
    PageHeader,
    Spinner,
    formatDate
} from '../ui';
import { type InboxRow, InboxScreen, nameColumn } from './inbox';

function FormSettingsModal({
    form,
    onClose,
    onSaved
}: Readonly<{ form: FormSummary | null; onClose: () => void; onSaved: () => void }>) {
    const [email, setEmail] = useState('');
    const [url, setUrl] = useState('');
    const [enabled, setEnabled] = useState(true);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);
    const [loadedKey, setLoadedKey] = useState<string | null>(null);

    if (form && loadedKey !== form.formKey) {
        setLoadedKey(form.formKey);
        setEmail(form.notifyEmail);
        setUrl(form.webhookUrl);
        setEnabled(form.webhookEnabled);
        setErrors({});
    }

    const save = async () => {
        if (!form) return;
        setSaving(true);
        setErrors({});
        try {
            await api.patch(`/admin/form-submissions/settings/${form.formKey}`, {
                notifyEmail: email.trim(),
                webhookUrl: url.trim(),
                webhookEnabled: enabled
            });
            toast.success('Form settings saved');
            onSaved();
            onClose();
        } catch (e) {
            if (e instanceof ApiError) setErrors(e.fieldErrors);
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    return (
        <Modal
            open={form !== null}
            onClose={onClose}
            title={`${form?.formName ?? ''} settings`}
            description='Who is emailed and which webhook (for example a CRM) receives each new submission.'
            footer={
                <>
                    <Button size='dash' variant='outline' onClick={onClose}>
                        Cancel
                    </Button>
                    <Button size='dash' variant='navy' disabled={saving} onClick={() => void save()}>
                        {saving ? <Spinner className='size-4 text-white' /> : null}
                        Save
                    </Button>
                </>
            }>
            <div className='flex flex-col gap-4'>
                <TextField
                    label='Notification email'
                    type='email'
                    value={email}
                    error={errors.notifyEmail}
                    hint='Leave empty to use the default address.'
                    onChange={(e) => setEmail(e.target.value)}
                />
                <TextField
                    label='Webhook URL'
                    type='url'
                    value={url}
                    error={errors.webhookUrl}
                    placeholder='https://...'
                    onChange={(e) => setUrl(e.target.value)}
                />
                <SwitchField label='Send to the webhook' checked={enabled} onChange={setEnabled} />
            </div>
        </Modal>
    );
}

/** Index of every website form with its unread/new counts; click through to the submissions. */
export function FormsIndexScreen() {
    const { data, loading, error, refetch } = useQuery<FormSummary[]>('/admin/form-submissions/forms');
    const [editing, setEditing] = useState<FormSummary | null>(null);
    return (
        <>
            <PageHeader
                title='Forms'
                subtitle='Every website form, with its submissions, notification email and webhook.'
            />
            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton rows={3} />
            ) : data?.length ? (
                <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
                    {data.map((form) => (
                        <Card key={form.formKey} className='flex flex-col gap-3 p-5'>
                            <div className='flex items-start justify-between gap-2'>
                                <div className='min-w-0'>
                                    <Link
                                        href={`/dashboard/forms/${form.formKey}`}
                                        className='block truncate font-heading text-base font-semibold text-ink hover:text-navy'>
                                        {form.formName}
                                    </Link>
                                    <code className='text-xs text-ink-muted'>{form.formKey}</code>
                                </div>
                                <CountBadge count={form.new} />
                            </div>
                            <dl className='grid grid-cols-3 gap-2 text-center'>
                                {[
                                    ['Total', form.total],
                                    ['New', form.new],
                                    ['Unread', form.unread]
                                ].map(([label, value]) => (
                                    <div key={label} className='rounded-lg bg-dash-bg px-2 py-2'>
                                        <dd className='font-poppins text-xl font-semibold text-navy'>{value}</dd>
                                        <dt className='text-xs text-ink-muted'>{label}</dt>
                                    </div>
                                ))}
                            </dl>
                            <div className='flex flex-wrap items-center gap-1.5 text-xs text-ink-muted'>
                                <Badge tone={form.webhookUrl && form.webhookEnabled ? 'success' : 'neutral'}>
                                    Webhook {form.webhookUrl && form.webhookEnabled ? 'on' : 'off'}
                                </Badge>
                                <Badge tone={form.notifyEmail ? 'success' : 'neutral'}>
                                    {form.notifyEmail ? 'Email set' : 'Default email'}
                                </Badge>
                                <span className='ml-auto'>Last: {formatDate(form.lastAt)}</span>
                            </div>
                            <div className='mt-auto flex gap-2'>
                                <Button asChild size='dash' variant='navy' className='flex-1'>
                                    <Link href={`/dashboard/forms/${form.formKey}`}>View submissions</Link>
                                </Button>
                                <Button
                                    size='dashIcon'
                                    variant='outline'
                                    aria-label={`${form.formName} settings`}
                                    onClick={() => setEditing(form)}>
                                    <Settings2 className='size-4' />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <EmptyState
                    icon={ScrollText}
                    title='No forms yet'
                    description='A form appears here after its first submission.'
                />
            )}
            <FormSettingsModal form={editing} onClose={() => setEditing(null)} onSaved={refetch} />
        </>
    );
}

const asForm = (r: InboxRow) => r as FormSubmission;
const fieldValue = (r: FormSubmission, pattern: RegExp) =>
    r.fields.find((f) => pattern.test(f.key) || pattern.test(f.label))?.value ?? '';

export function FormSubmissionsScreen({ formKey }: Readonly<{ formKey: string }>) {
    const summaries = useQuery<FormSummary[]>('/admin/form-submissions/forms');
    const summary = summaries.data?.find((f) => f.formKey === formKey) ?? null;
    const [editing, setEditing] = useState<FormSummary | null>(null);
    return (
        <>
            <InboxScreen
                headerExtra={<BackLink href='/dashboard/forms'>All forms</BackLink>}
                endpoint='/admin/form-submissions'
                extraQuery={{ formKey }}
                title={summary?.formName ?? formKey}
                subtitle='Submissions for this form. Click a row to see every answer and attachment.'
                exportName={`form-${formKey}`}
                searchPlaceholder='Search submissions...'
                noun='this submission'
                canResend
                drawerTitle={(r) => fieldValue(asForm(r), /name/i) || asForm(r).formName}
                actions={
                    summary ? (
                        <Button size='dash' variant='outline' onClick={() => setEditing(summary)}>
                            <Settings2 className='size-4' /> Form settings
                        </Button>
                    ) : null
                }
                columns={[
                    nameColumn((r) => {
                        const f = asForm(r);
                        return { title: fieldValue(f, /name/i) || f.formName, sub: fieldValue(f, /email/i) };
                    }),
                    {
                        key: 'phone',
                        header: 'Phone',
                        hideOnMobile: true,
                        cell: (r) => fieldValue(asForm(r), /phone|mobile/i) || '-'
                    },
                    {
                        key: 'file',
                        header: 'File',
                        hideOnMobile: true,
                        cell: (r) => (r.attachment ? <Badge tone='navy'>Attached</Badge> : '-')
                    }
                ]}
            />
            <FormSettingsModal form={editing} onClose={() => setEditing(null)} onSaved={summaries.refetch} />
        </>
    );
}

const asContact = (r: InboxRow) => r as ContactMessage;
export function MessagesScreen() {
    return (
        <InboxScreen
            endpoint='/admin/contacts'
            title='Messages'
            subtitle='Messages sent through the website contact form.'
            exportName='contact-messages'
            searchPlaceholder='Search name, email, subject...'
            noun='this message'
            drawerTitle={(r) => asContact(r).fullName}
            columns={[
                nameColumn((r) => ({ title: asContact(r).fullName, sub: asContact(r).email })),
                {
                    key: 'subject',
                    header: 'Subject',
                    cell: (r) => <span className='line-clamp-2'>{asContact(r).subject}</span>
                },
                { key: 'phone', header: 'Phone', hideOnMobile: true, cell: (r) => asContact(r).phone }
            ]}
        />
    );
}

const asCareer = (r: InboxRow) => r as CareerEnquiry;
export function CareerScreen() {
    return (
        <InboxScreen
            endpoint='/admin/career-enquiries'
            title='Career Enquiries'
            subtitle='People who want to join the London Language Club team.'
            exportName='career-enquiries'
            searchPlaceholder='Search name, email, position...'
            noun='this enquiry'
            drawerTitle={(r) => asCareer(r).fullName}
            columns={[
                nameColumn((r) => ({ title: asCareer(r).fullName, sub: asCareer(r).email })),
                { key: 'position', header: 'Position', cell: (r) => asCareer(r).position || '-' },
                {
                    key: 'cv',
                    header: 'CV',
                    hideOnMobile: true,
                    cell: (r) => (asCareer(r).attachment || asCareer(r).cvUrl ? <Badge tone='navy'>CV</Badge> : '-')
                }
            ]}
        />
    );
}
