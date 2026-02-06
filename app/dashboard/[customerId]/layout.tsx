import { redirect } from 'next/navigation';
import { loginAction } from '@/app/actions';
import DashboardLayout from '@/components/DashboardLayout';

interface LayoutProps {
    children: React.ReactNode;
    params: Promise<{ customerId: string }>;
}

export default async function Layout({ children, params }: LayoutProps) {
    const { customerId } = (await params);

    const authResult = await loginAction(customerId);

    if (!authResult.success || !authResult.customer) {
        redirect('/');
    }

    return (
        <DashboardLayout user={authResult.customer}>
            {children}
        </DashboardLayout>
    );
}
