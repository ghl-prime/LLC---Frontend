'use client';

import { Suspense, useEffect, useState } from 'react';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { AuthCard } from '@/components/dashboard/auth-card';
import { TextField } from '@/components/dashboard/fields';
import { Spinner } from '@/components/dashboard/ui';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/admin-api/auth';
import { ApiError, errorMessage } from '@/lib/admin-api/client';

const schema = z.object({
    email: z.email('Enter a valid email address'),
    password: z.string().min(1, 'Enter your password')
});
type Values = z.infer<typeof schema>;

const safeNext = (next: string | null) => (next && next.startsWith('/dashboard') ? next : '/dashboard');

function LoginForm() {
    const { login, status } = useAuth();
    const router = useRouter();
    const params = useSearchParams();
    const [show, setShow] = useState(false);
    const [formError, setFormError] = useState('');
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<Values>({ resolver: zodResolver(schema) });

    useEffect(() => {
        if (status === 'authenticated') router.replace(safeNext(params.get('next')));
    }, [status, router, params]);

    const onSubmit = async (values: Values) => {
        setFormError('');
        try {
            await login(values.email, values.password);
            router.replace(safeNext(params.get('next')));
        } catch (error) {
            setFormError(
                error instanceof ApiError && error.status === 401
                    ? 'Incorrect email or password.'
                    : errorMessage(error)
            );
        }
    };

    return (
        <AuthCard
            title='Sign in'
            description='Use your London Language Club admin account.'
            footer={
                <Link href='/' className='text-navy hover:underline'>
                    Back to the website
                </Link>
            }>
            <form method='post' onSubmit={handleSubmit(onSubmit)} noValidate className='flex flex-col gap-4'>
                {formError ? (
                    <p role='alert' className='rounded-lg bg-crimson-soft px-3 py-2 text-sm text-crimson'>
                        {formError}
                    </p>
                ) : null}
                <TextField
                    label='Email'
                    type='email'
                    autoComplete='username'
                    error={errors.email?.message}
                    {...register('email')}
                />
                <div className='relative'>
                    <TextField
                        label='Password'
                        type={show ? 'text' : 'password'}
                        autoComplete='current-password'
                        className='pr-11'
                        error={errors.password?.message}
                        {...register('password')}
                    />
                    <button
                        type='button'
                        onClick={() => setShow((s) => !s)}
                        aria-label={show ? 'Hide password' : 'Show password'}
                        className='absolute top-[30px] right-2 flex size-8 items-center justify-center rounded-md text-ink-muted hover:text-navy'>
                        {show ? <EyeOff className='size-4' /> : <Eye className='size-4' />}
                    </button>
                </div>
                <div className='-mt-2 text-right'>
                    <Link href='/forgot-password' className='text-sm text-navy hover:underline'>
                        Forgot password?
                    </Link>
                </div>
                <Button type='submit' variant='navy' size='cta' disabled={isSubmitting} className='w-full'>
                    {isSubmitting ? <Spinner className='size-4 text-white' /> : null}
                    Sign in
                </Button>
            </form>
        </AuthCard>
    );
}

export default function LoginPage() {
    return (
        <Suspense>
            <LoginForm />
        </Suspense>
    );
}
