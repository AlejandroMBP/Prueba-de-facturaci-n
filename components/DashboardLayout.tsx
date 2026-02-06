'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';
import { Customer } from '@/lib/mockData';

interface DashboardLayoutProps {
    children: React.ReactNode;
    user: Customer;
}

export default function DashboardLayout({ children, user }: DashboardLayoutProps) {
    const router = useRouter();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleLogout = () => {
        router.push('/');
    };

    const handleToggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            <Sidebar
                onLogout={handleLogout}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col h-full overflow-hidden w-full relative">
                <Header userName={user.name} onMenuClick={handleToggleSidebar} />

                <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
                    <div className="animate-fade-in space-y-6 max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>

                <Footer />
            </div>
        </div>
    );
}
