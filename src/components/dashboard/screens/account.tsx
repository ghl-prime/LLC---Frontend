'use client';

import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/admin-api/auth';
import { ApiError, api, errorMessage } from '@/lib/admin-api/client';
import { ROLE_LABEL } from '@/lib/admin-api/types';

import { TextField } from '../fields';
import { Badge, Card, CardHeader, PageHeader, Spinner } from '../ui';

const profileSchema = z.object({ name: z.string().trim().min(1, 'Enter your name').max(120) });
const passwordSchema = z
    .object({
        currentPassword: z.string().min(1, 'Enter your current password'),
        newPassword: z
            .string()
            .min(10, 'Use at least 10 characters')
            .regex(/[A-Za-z]/, 'Include at least one letter')
            .regex(/[0-9]/, 'Include at least one number'),
        confirm: z.string()
    })
    .refine((v) => v.newPassword === v.confirm, { path: ['confirm'], message: 'Passwords do not match' });

export default function AccountScreen() {
    const { user, reload } = useAuth();
    const [apiErrors, setApiErrors] = useState<Record<string, string>>({});

    const profile = useForm<z.infer<typeof profileSchema>>({
        resolver: zodResolver(profileSchema),
        values: { name: user?.name ?? '' }
    });
    const password = useForm<z.infer<typeof passwordSchema>>({ resolver: zodResolver(passwordSchema) });

    const saveProfile = profile.handleSubmit(async (values) => {
        try {
            await api.patch('/auth/me', values);
            await reload();
            toast.success('Profile saved');
        } catch (e) {
            toast.error(errorMessage(e));
        }
    });

    const savePassword = password.handleSubmit(async (values) => {
        setApiErrors({});
        try {
            await api.patch('/auth/me/password', {
                currentPassword: values.currentPassword,
                newPassword: values.newPassword
            });
            toast.success('Password changed. Other sessions were signed out.');
            password.reset();
        } catch (e) {
            if (e instanceof ApiError) {
                setApiErrors(e.fieldErrors);
                if (e.status === 400 || e.status === 401 || e.status === 403)
                    setApiErrors((p) => ({ ...p, currentPassword: p.currentPassword ?? e.message }));
            }
            toast.error(errorMessage(e));
        }
    });

    return (
        <>
            <PageHeader title='My account' subtitle='Your profile and password.' />
            <div className='grid max-w-4xl gap-6 lg:grid-cols-2'>
                <Card id='profile'>
                    <CardHeader
                        title='Profile'
                        actions={user ? <Badge tone='navy'>{ROLE_LABEL[user.role]}</Badge> : null}
                    />
                    <form method='post' onSubmit={saveProfile} noValidate className='grid gap-4 p-5'>
                        <TextField
                            label='Name'
                            error={profile.formState.errors.name?.message}
                            {...profile.register('name')}
                        />
                        <TextField
                            label='Email'
                            value={user?.email ?? ''}
                            readOnly
                            disabled
                            hint='Ask a super admin to change your email.'
                        />
                        <Button
                            type='submit'
                            variant='navy'
                            size='dash'
                            className='self-start'
                            disabled={profile.formState.isSubmitting}>
                            {profile.formState.isSubmitting ? <Spinner className='size-4 text-white' /> : null}
                            Save profile
                        </Button>
                    </form>
                </Card>
                <Card id='password'>
                    <CardHeader
                        title='Change password'
                        description='You stay signed in here; other sessions are signed out.'
                    />
                    <form method='post' onSubmit={savePassword} noValidate className='grid gap-4 p-5'>
                        <TextField
                            label='Current password'
                            type='password'
                            autoComplete='current-password'
                            error={password.formState.errors.currentPassword?.message ?? apiErrors.currentPassword}
                            {...password.register('currentPassword')}
                        />
                        <TextField
                            label='New password'
                            type='password'
                            autoComplete='new-password'
                            hint='At least 10 characters, with a letter and a number.'
                            error={password.formState.errors.newPassword?.message ?? apiErrors.newPassword}
                            {...password.register('newPassword')}
                        />
                        <TextField
                            label='Confirm new password'
                            type='password'
                            autoComplete='new-password'
                            error={password.formState.errors.confirm?.message}
                            {...password.register('confirm')}
                        />
                        <Button
                            type='submit'
                            variant='navy'
                            size='dash'
                            className='self-start'
                            disabled={password.formState.isSubmitting}>
                            {password.formState.isSubmitting ? <Spinner className='size-4 text-white' /> : null}
                            Change password
                        </Button>
                    </form>
                </Card>
            </div>
        </>
    );
}
