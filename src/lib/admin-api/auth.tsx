'use client';

import { type ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import { ApiError, api, onSessionExpired } from './client';
import { type AdminUser, ROLE_RANK, type Role } from './types';

type Status = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthContextValue {
    user: AdminUser | null;
    status: Status;
    login: (email: string, password: string) => Promise<AdminUser>;
    logout: () => Promise<void>;
    reload: () => Promise<void>;
    /** True when the signed-in user has at least this role. */
    can: (minimum: Role) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: Readonly<{ children: ReactNode }>) {
    const [user, setUser] = useState<AdminUser | null>(null);
    const [status, setStatus] = useState<Status>('loading');
    const router = useRouter();
    const pathname = usePathname();

    const reload = useCallback(async () => {
        try {
            const result = await api.get<AdminUser>('/auth/me');
            setUser(result.data);
            setStatus('authenticated');
        } catch (error) {
            if (error instanceof ApiError && error.status === 0) {
                // API unreachable: keep whatever we had instead of kicking the user out
                setStatus((s) => (s === 'loading' ? 'unauthenticated' : s));
                return;
            }
            setUser(null);
            setStatus('unauthenticated');
        }
    }, []);

    useEffect(() => {
        void reload();
    }, [reload]);

    // Refresh failed somewhere in the API client: back to the login page.
    useEffect(() => {
        onSessionExpired(() => {
            setUser(null);
            setStatus('unauthenticated');
            if (pathname.startsWith('/dashboard')) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
        });
        return () => onSessionExpired(null);
    }, [pathname, router]);

    const login = useCallback(async (email: string, password: string) => {
        const result = await api.post<{ user: AdminUser }>('/auth/login', { email, password });
        setUser(result.data.user);
        setStatus('authenticated');
        return result.data.user;
    }, []);

    const logout = useCallback(async () => {
        try {
            await api.post('/auth/logout');
        } finally {
            setUser(null);
            setStatus('unauthenticated');
            router.replace('/login');
        }
    }, [router]);

    const value = useMemo<AuthContextValue>(
        () => ({
            user,
            status,
            login,
            logout,
            reload,
            can: (minimum) => (user ? ROLE_RANK[user.role] >= ROLE_RANK[minimum] : false)
        }),
        [user, status, login, logout, reload]
    );
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
    return context;
}
