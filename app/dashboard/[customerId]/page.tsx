import { redirect } from 'next/navigation';
import { getInvoicesAction } from '@/app/actions';
import ServiceList from '@/components/ServiceList';

interface PageProps {
    params: Promise<{ customerId: string }>;
}

export default async function DashboardPage({ params }: PageProps) {
    const { customerId } = (await params);
    const invoices = await getInvoicesAction(customerId);

    return (
        <ServiceList invoices={invoices} />
    );
}
