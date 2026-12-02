'use client';

import { Suspense, useEffect, useState } from 'react';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { AuthCard } from '@/components/dashboard/auth-card';
import { TextField } from '@/components/dashboard/fields';
import { Spinner } from '@/components/dashboard/ui';
import { Button } from '@/components/ui/button';
import { api, errorMessage } from '@/lib/admin-api/client';

const passwordRules = z
    .string()
    .min(10, 'Use at least 10 characters')
    .regex(/[A-Za-z]/, 'Include at least one letter')
    .regex(/[0-9]/, 'Include at least one number');

const schema = z
    .object({ password: passwordRules, confirm: z.string() })
    .refine((v) => v.password === v.confirm, { path: ['confirm'], message: 'Passwords do not match' });
type Values = z.infer<typeof schema>;

function ResetForm() {
    const token = useSearchParams().get('token') ?? '';
    const [state, setState] = useState<'checking' | 'valid' | 'invalid' | 'done'>('checking');
    const [message, setMessage] = useState('');
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<Values>({ resolver: zodResolver(schema) });

    useEffect(() => {
        if (!token) {
            setState('invalid');
            setMessage('This reset link is not valid. Request a new one.');
            return;
        }
        api.post('/auth/reset-password/check', { token })
            .then(() => setState('valid'))
            .catch((error: unknown) => {
                setState('invalid');
                setMessage(errorMessage(error));
            });
    }, [token]);

    const onSubmit = async (values: Values) => {
        setMessage('');
        try {
            await api.post('/auth/reset-password', { token, password: values.password });
            setState('done');
        } catch (error) {
            setMessage(errorMessage(error));
        }
    };

    return (
        <AuthCard
            title='Choose a new password'
            footer={
                <Link href='/login' className='text-navy hover:underline'>
                    Back to sign in
                </Link>
            }>
            {state === 'checking' ? (
                <div className='flex justify-center py-6'>
                    <Spinner />
                </div>
            ) : state === 'invalid' ? (
                <div className='flex flex-col gap-3'>
                    <p role='alert' className='rounded-lg bg-crimson-soft px-3 py-3 text-sm text-crimson'>
                        {message}
                    </p>
                    <Link href='/forgot-password' className='text-sm text-navy hover:underline'>
                        Request a new link
                    </Link>
                </div>
            ) : state === 'done' ? (
                <div className='flex flex-col gap-3'>
                    <p role='status' className='rounded-lg bg-success-soft px-3 py-3 text-sm text-success'>
                        Your password has been changed. You can now sign in.
                    </p>
                    <Button asChild variant='navy' size='cta'>
                        <Link href='/login'>Sign in</Link>
                    </Button>
                </div>
            ) : (
                <form method='post' onSubmit={handleSubmit(onSubmit)} noValidate className='flex flex-col gap-4'>
                    {message ? (
                        <p role='alert' className='rounded-lg bg-crimson-soft px-3 py-2 text-sm text-crimson'>
                            {message}
                        </p>
                    ) : null}
                    <TextField
                        label='New password'
                        type='password'
                        autoComplete='new-password'
                        hint='At least 10 characters, with a letter and a number.'
                        error={errors.password?.message}
                        {...register('password')}
                    />
                    <TextField
                        label='Confirm password'
                        type='password'
                        autoComplete='new-password'
                        error={errors.confirm?.message}
                        {...register('confirm')}
                    />
                    <Button type='submit' variant='navy' size='cta' disabled={isSubmitting} className='w-full'>
                        {isSubmitting ? <Spinner className='size-4 text-white' /> : null}
                        Change password
                    </Button>
                </form>
            )}
        </AuthCard>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense>
            <ResetForm />
        </Suspense>
    );
}
