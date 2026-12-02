import type { Metadata } from 'next';

import UsersScreen from '@/components/dashboard/screens/users';

export const metadata: Metadata = { title: 'Admin Users' };

export default function Page() {
    return <UsersScreen />;
}
