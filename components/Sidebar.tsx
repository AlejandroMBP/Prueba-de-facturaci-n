'use client';

import Image from 'next/image';
import Link from 'next/link';

interface SidebarProps {
    onLogout: () => void;
    isOpen: boolean;
    onClose: () => void;
    customerId?: string;
}

import { usePathname } from 'next/navigation';

export default function Sidebar({ onLogout, isOpen, onClose }: SidebarProps) {
    const pathname = usePathname();
    const customerId = pathname.split('/')[2];

    const isActive = (path: string) => {
        if (path === '') return pathname === `/dashboard/${customerId}`;
        return pathname.includes(path);
    };

    return (
        <>
            <div
                className={`fixed inset-0 bg-slate-900/50 backdrop-blur-[2px] z-30 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onClose}
            />

            <aside
                className={`
          fixed md:relative flex flex-col w-72 md:w-64 shrink-0 bg-blue-950 text-white h-screen z-40 shadow-2xl transition-transform duration-300 ease-in-out left-0 top-0 bottom-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
            >
                <div className="h-16 flex items-center justify-between px-6 border-b border-white/10 shrink-0">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-blue-600/20">
                            <Image
                                src="/Image/logo.jpeg"
                                alt="Logo"
                                width={32}
                                height={32}
                            />
                        </div>
                        <span className="font-bold text-xl tracking-tight">Facturando</span>
                    </div>
                    <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                    <Link
                        href={`/dashboard/${customerId}`}
                        className={`flex items-center px-4 py-3 rounded-xl transition-all font-medium ${isActive('') ? 'bg-white/10 text-white border border-white/5 shadow-sm' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                    >
                        <svg className="w-5 h-5 mr-3 opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                        </svg>
                        Mis Servicios
                    </Link>
                    <Link
                        href={`/dashboard/${customerId}/payments`}
                        className={`flex items-center px-4 py-3 rounded-xl transition-all font-medium ${isActive('payments') ? 'bg-white/10 text-white border border-white/5 shadow-sm' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                    >
                        <svg className="w-5 h-5 mr-3 opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                        Pagos
                    </Link>
                </nav>

                <div className="p-3 border-t border-white/10">
                    <button
                        onClick={onLogout}
                        className="flex items-center w-full px-4 py-3 text-slate-300 hover:bg-white/5 hover:text-red-300 rounded-xl transition-all font-medium"
                    >
                        <svg className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                        </svg>
                        Cerrar Sesión
                    </button>
                </div>
            </aside>
        </>
    );
}
