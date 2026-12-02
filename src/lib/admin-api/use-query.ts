'use client';

import { useCallback, useEffect, useState } from 'react';

import { ApiError, type ApiMeta, api } from './client';

type Params = Record<string, string | number | boolean | null | undefined>;

export interface QueryState<T> {
    data: T | null;
    meta: ApiMeta | null;
    loading: boolean;
    error: ApiError | null;
    refetch: () => void;
    setData: (updater: (current: T | null) => T | null) => void;
}

interface Inner<T> {
    data: T | null;
    meta: ApiMeta | null;
    loading: boolean;
    error: ApiError | null;
}

/** GET `path` with `params`; refetches when they change. `path = null` skips the request. */
export function useQuery<T>(path: string | null, params?: Params): QueryState<T> {
    const [state, setState] = useState<Inner<T>>({ data: null, meta: null, loading: path !== null, error: null });
    const [tick, setTick] = useState(0);
    const key = JSON.stringify(params ?? {});

    useEffect(() => {
        if (path === null) return;
        const controller = new AbortController();
        setState((s) => ({ ...s, loading: true, error: null }));
        api.get<T>(path, JSON.parse(key) as Params, controller.signal)
            .then((result) => setState({ data: result.data, meta: result.meta, loading: false, error: null }))
            .catch((error: unknown) => {
                if (error instanceof DOMException && error.name === 'AbortError') return;
                setState((s) => ({
                    ...s,
                    loading: false,
                    error: error instanceof ApiError ? error : new ApiError(0, 'Could not load data')
                }));
            });
        return () => controller.abort();
    }, [path, key, tick]);

    const refetch = useCallback(() => setTick((t) => t + 1), []);
    const setData = useCallback(
        (updater: (current: T | null) => T | null) => setState((s) => ({ ...s, data: updater(s.data) })),
        []
    );
    return { ...state, refetch, setData };
}

export function useDebounced<T>(value: T, delay = 350): T {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
        const id = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(id);
    }, [value, delay]);
    return debounced;
}
