import type { Metadata } from 'next';

import { FormSubmissionsScreen } from '@/components/dashboard/screens/forms';

export const metadata: Metadata = { title: 'Form submissions' };

export default async function Page({ params }: Readonly<{ params: Promise<{ form: string }> }>) {
    const { form } = await params;
    return <FormSubmissionsScreen formKey={form} />;
}
