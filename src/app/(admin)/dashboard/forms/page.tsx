import type { Metadata } from 'next';

import { FormsIndexScreen } from '@/components/dashboard/screens/forms';

export const metadata: Metadata = { title: 'Forms' };

export default function Page() {
    return <FormsIndexScreen />;
}
