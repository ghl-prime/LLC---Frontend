import type { Metadata } from 'next';

import { CareerScreen } from '@/components/dashboard/screens/forms';

export const metadata: Metadata = { title: 'Career enquiries' };

export default function Page() {
    return <CareerScreen />;
}
