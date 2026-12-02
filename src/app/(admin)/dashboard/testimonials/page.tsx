import type { Metadata } from 'next';

import TestimonialsScreen from '@/components/dashboard/screens/testimonials';

export const metadata: Metadata = { title: 'Testimonials' };

export default function Page() {
    return <TestimonialsScreen />;
}
