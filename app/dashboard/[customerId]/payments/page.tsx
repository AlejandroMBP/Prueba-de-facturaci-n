import { getInvoicesAction } from '@/app/actions';
import Dashboard from '@/components/Dashboard';

interface PageProps {
    params: Promise<{ customerId: string }>;
}

export default async function PaymentsPage({ params }: PageProps) {
    const { customerId } = await params;
    const invoices = await getInvoicesAction(customerId);

    return <Dashboard invoices={invoices} />;
}
