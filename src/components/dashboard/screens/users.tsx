'use client';

import { useState } from 'react';

import { KeyRound, Pencil, Plus, Trash2, Users } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/admin-api/auth';
import { ApiError, api, errorMessage } from '@/lib/admin-api/client';
import { type AdminUser, ROLE_LABEL, type Role } from '@/lib/admin-api/types';
import { useDebounced, useQuery } from '@/lib/admin-api/use-query';

import { useConfirm } from '../confirm';
import { type Column, DataTable } from '../data-table';
import { Modal } from '../drawer';
import { SelectField, SwitchField, TextField } from '../fields';
import {
    Badge,
    EmptyState,
    ErrorState,
    FilterSelect,
    ListSkeleton,
    PageHeader,
    Pagination,
    SearchInput,
    Spinner,
    Toolbar,
    formatDate
} from '../ui';

const LIMIT = 25;
const ROLE_OPTIONS = (Object.keys(ROLE_LABEL) as Role[]).map((r) => ({ value: r, label: ROLE_LABEL[r] }));

interface Draft {
    _id?: string;
    name: string;
    email: string;
    password: string;
    role: Role;
    isActive: boolean;
}

export default function UsersScreen() {
    const { user: me } = useAuth();
    const confirm = useConfirm();
    const [search, setSearch] = useState('');
    const [role, setRole] = useState('');
    const [page, setPage] = useState(1);
    const debounced = useDebounced(search);
    const { data, meta, loading, error, refetch } = useQuery<AdminUser[]>('/admin/users', {
        search: debounced,
        role,
        page,
        limit: LIMIT
    });
    const [draft, setDraft] = useState<Draft | null>(null);
    const [resetFor, setResetFor] = useState<AdminUser | null>(null);
    const [newPassword, setNewPassword] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);

    const save = async () => {
        if (!draft) return;
        setSaving(true);
        setErrors({});
        try {
            if (draft._id) {
                await api.patch(`/admin/users/${draft._id}`, {
                    name: draft.name,
                    role: draft.role,
                    isActive: draft.isActive
                });
            } else {
                await api.post('/admin/users', {
                    name: draft.name,
                    email: draft.email,
                    password: draft.password,
                    role: draft.role
                });
            }
            toast.success(draft._id ? 'Account saved' : 'Account created');
            setDraft(null);
            refetch();
        } catch (e) {
            if (e instanceof ApiError) setErrors(e.fieldErrors);
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    const resetPassword = async () => {
        if (!resetFor) return;
        setSaving(true);
        setErrors({});
        try {
            await api.patch(`/admin/users/${resetFor._id}/password`, { password: newPassword });
            toast.success('Password changed. The user was signed out everywhere.');
            setResetFor(null);
            setNewPassword('');
        } catch (e) {
            if (e instanceof ApiError) setErrors(e.fieldErrors);
            toast.error(errorMessage(e));
        } finally {
            setSaving(false);
        }
    };

    const toggleActive = async (u: AdminUser) => {
        try {
            await api.patch(`/admin/users/${u._id}`, { isActive: !u.isActive });
            toast.success(u.isActive ? 'Account deactivated' : 'Account activated');
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const remove = async (u: AdminUser) => {
        if (
            !(await confirm({
                title: `Delete ${u.name || u.email}?`,
                description: 'The account is removed permanently.',
                danger: true
            }))
        )
            return;
        try {
            await api.delete(`/admin/users/${u._id}`);
            toast.success('Account deleted');
            refetch();
        } catch (e) {
            toast.error(errorMessage(e));
        }
    };

    const columns: Column<AdminUser>[] = [
        {
            key: 'name',
            header: 'User',
            cell: (u) => (
                <span className='block min-w-0'>
                    <span className='block truncate font-medium text-ink'>
                        {u.name || '(no name)'} {u._id === me?._id ? <Badge tone='navy'>You</Badge> : null}
                    </span>
                    <span className='block truncate text-xs text-ink-muted'>{u.email}</span>
                </span>
            )
        },
        {
            key: 'role',
            header: 'Role',
            cell: (u) => (
                <Badge tone={u.role === 'super_admin' ? 'coral' : u.role === 'admin' ? 'navy' : 'neutral'}>
                    {ROLE_LABEL[u.role]}
                </Badge>
            )
        },
        {
            key: 'status',
            header: 'Status',
            cell: (u) => (
                <button
                    type='button'
                    disabled={u._id === me?._id}
                    onClick={() => void toggleActive(u)}
                    title={u._id === me?._id ? 'You cannot deactivate yourself' : 'Click to toggle'}
                    aria-label={`${u.isActive ? 'Deactivate' : 'Activate'} ${u.email}`}>
                    <Badge tone={u.isActive ? 'success' : 'neutral'}>{u.isActive ? 'Active' : 'Inactive'}</Badge>
                </button>
            )
        },
        { key: 'last', header: 'Last sign-in', hideOnMobile: true, cell: (u) => formatDate(u.lastLoginAt, true) },
        {
            key: 'actions',
            header: 'Actions',
            className: 'w-36',
            cell: (u) => (
                <div className='flex'>
                    <Button
                        size='dashIcon'
                        variant='ghost'
                        aria-label={`Edit ${u.email}`}
                        onClick={() => {
                            setErrors({});
                            setDraft({
                                _id: u._id,
                                name: u.name,
                                email: u.email,
                                password: '',
                                role: u.role,
                                isActive: u.isActive
                            });
                        }}>
                        <Pencil className='size-4' />
                    </Button>
                    <Button
                        size='dashIcon'
                        variant='ghost'
                        aria-label={`Reset password for ${u.email}`}
                        onClick={() => {
                            setErrors({});
                            setNewPassword('');
                            setResetFor(u);
                        }}>
                        <KeyRound className='size-4' />
                    </Button>
                    <Button
                        size='dashIcon'
                        variant='ghost'
                        disabled={u._id === me?._id}
                        aria-label={`Delete ${u.email}`}
                        className='hover:bg-crimson-soft hover:text-crimson'
                        onClick={() => void remove(u)}>
                        <Trash2 className='size-4' />
                    </Button>
                </div>
            )
        }
    ];

    return (
        <>
            <PageHeader
                title='Admin Users'
                subtitle='Dashboard accounts. Super admins manage everything, admins manage content, inboxes and settings, editors manage content only.'
                actions={
                    <Button
                        size='dash'
                        variant='navy'
                        onClick={() => {
                            setErrors({});
                            setDraft({ name: '', email: '', password: '', role: 'editor', isActive: true });
                        }}>
                        <Plus className='size-4' /> Add user
                    </Button>
                }
            />
            <Toolbar>
                <SearchInput
                    value={search}
                    onChange={(v) => {
                        setSearch(v);
                        setPage(1);
                    }}
                    placeholder='Search name or email...'
                />
                <FilterSelect
                    label='Role'
                    value={role}
                    onChange={(v) => {
                        setRole(v);
                        setPage(1);
                    }}
                    options={[{ value: '', label: 'All roles' }, ...ROLE_OPTIONS]}
                />
            </Toolbar>
            {error ? (
                <ErrorState message={error.message} onRetry={refetch} />
            ) : loading && !data ? (
                <ListSkeleton rows={4} />
            ) : data?.length ? (
                <>
                    <DataTable columns={columns} rows={data} rowKey={(u) => u._id} />
                    <Pagination
                        page={meta?.page ?? 1}
                        totalPages={meta?.totalPages ?? 1}
                        total={meta?.total ?? 0}
                        limit={LIMIT}
                        onChange={setPage}
                    />
                </>
            ) : (
                <EmptyState icon={Users} title='No users found' />
            )}

            <Modal
                open={draft !== null}
                onClose={() => setDraft(null)}
                title={draft?._id ? 'Edit user' : 'New user'}
                description={draft?._id ? draft.email : 'Create an account and share the password securely.'}
                footer={
                    <>
                        <Button size='dash' variant='outline' onClick={() => setDraft(null)}>
                            Cancel
                        </Button>
                        <Button size='dash' variant='navy' disabled={saving} onClick={() => void save()}>
                            {saving ? <Spinner className='size-4 text-white' /> : null}
                            Save
                        </Button>
                    </>
                }>
                {draft ? (
                    <div className='flex flex-col gap-4'>
                        <TextField
                            label='Name'
                            required
                            value={draft.name}
                            error={errors.name}
                            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                        />
                        {!draft._id ? (
                            <>
                                <TextField
                                    label='Email'
                                    type='email'
                                    required
                                    value={draft.email}
                                    error={errors.email}
                                    onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                                />
                                <TextField
                                    label='Password'
                                    type='password'
                                    autoComplete='new-password'
                                    required
                                    value={draft.password}
                                    error={errors.password}
                                    hint='At least 10 characters, with a letter and a number.'
                                    onChange={(e) => setDraft({ ...draft, password: e.target.value })}
                                />
                            </>
                        ) : null}
                        <SelectField
                            label='Role'
                            value={draft.role}
                            options={ROLE_OPTIONS}
                            error={errors.role}
                            disabled={draft._id === me?._id}
                            hint={draft._id === me?._id ? 'You cannot change your own role.' : undefined}
                            onChange={(e) => setDraft({ ...draft, role: e.target.value as Role })}
                        />
                        {draft._id ? (
                            <SwitchField
                                label='Active'
                                description='Inactive accounts cannot sign in.'
                                checked={draft.isActive}
                                disabled={draft._id === me?._id}
                                onChange={(v) => setDraft({ ...draft, isActive: v })}
                            />
                        ) : null}
                    </div>
                ) : null}
            </Modal>

            <Modal
                open={resetFor !== null}
                onClose={() => setResetFor(null)}
                title='Reset password'
                description={resetFor?.email}
                footer={
                    <>
                        <Button size='dash' variant='outline' onClick={() => setResetFor(null)}>
                            Cancel
                        </Button>
                        <Button size='dash' variant='navy' disabled={saving} onClick={() => void resetPassword()}>
                            {saving ? <Spinner className='size-4 text-white' /> : null}
                            Set password
                        </Button>
                    </>
                }>
                <TextField
                    label='New password'
                    type='password'
                    autoComplete='new-password'
                    value={newPassword}
                    error={errors.password}
                    hint='The user is signed out everywhere.'
                    onChange={(e) => setNewPassword(e.target.value)}
                />
            </Modal>
        </>
    );
}
