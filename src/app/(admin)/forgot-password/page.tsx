'use client';

import { useState } from 'react';

import Link from 'next/link';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { AuthCard } from '@/components/dashboard/auth-card';
import { TextField } from '@/components/dashboard/fields';
import { Spinner } from '@/components/dashboard/ui';
import { Button } from '@/components/ui/button';
import { api, errorMessage } from '@/lib/admin-api/client';

const schema = z.object({ email: z.email('Enter a valid email address') });
type Values = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
    const [done, setDone] = useState('');
    const [formError, setFormError] = useState('');
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<Values>({ resolver: zodResolver(schema) });

    const onSubmit = async (values: Values) => {
        setFormError('');
        try {
            const result = await api.post('/auth/forgot-password', values);
            setDone(result.message);
        } catch (error) {
            setFormError(errorMessage(error));
        }
    };

    return (
        <AuthCard
            title='Forgot password'
            description='Enter your email and we will send you a link to choose a new password.'
            footer={
                <Link href='/login' className='text-navy hover:underline'>
                    Back to sign in
                </Link>
            }>
            {done ? (
                <p role='status' className='rounded-lg bg-success-soft px-3 py-3 text-sm text-success'>
                    {done}
                </p>
            ) : (
                <form method='post' onSubmit={handleSubmit(onSubmit)} noValidate className='flex flex-col gap-4'>
                    {formError ? (
                        <p role='alert' className='rounded-lg bg-crimson-soft px-3 py-2 text-sm text-crimson'>
                            {formError}
                        </p>
                    ) : null}
                    <TextField label='Email' type='email' autoComplete='email' error={errors.email?.message} {...register('email')} />
                    <Button type='submit' variant='navy' size='cta' disabled={isSubmitting} className='w-full'>
                        {isSubmitting ? <Spinner className='size-4 text-white' /> : null}
                        Send reset link
                    </Button>
                </form>
            )}
        </AuthCard>
    );
}
