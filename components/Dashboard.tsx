'use client';

import { useState } from 'react';
import { Invoice } from '@/lib/mockData';
import InvoiceList from './InvoiceList';
import PaymentModal from './PaymentModal';
interface DashboardProps {
    invoices: Invoice[];
}

export default function Dashboard({ invoices: initialInvoices }: DashboardProps) {
    const [invoices, setInvoices] = useState(initialInvoices);
    const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handlePayClick = (invoice: Invoice) => {
        setSelectedInvoice(invoice);
        setIsModalOpen(true);
    };

    const handlePaymentSuccess = (paidInvoiceId: string) => {
        setInvoices((prev) =>
            prev.map((inv) =>
                inv.id === paidInvoiceId ? { ...inv, status: 'pagado' } : inv
            )
        );
        setSelectedInvoice(null);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedInvoice(null);
    };

    return (
        <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Mis Facturas</h2>
                    <p className="text-slate-500 mt-1">Gestiona y consulta el estado de tus pagos.</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn-secondary flex items-center justify-center shadow-sm w-full sm:w-auto">
                        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Exportar
                    </button>
                    <button className="btn-primary shadow-lg shadow-blue-900/20 w-full sm:w-auto">
                        + Nueva Factura
                    </button>
                </div>
            </div>

            <InvoiceList invoices={invoices} onPay={handlePayClick} />

            {selectedInvoice && (
                <PaymentModal
                    invoice={selectedInvoice}
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    onPaymentSuccess={handlePaymentSuccess}
                />
            )}
        </>
    );
}
