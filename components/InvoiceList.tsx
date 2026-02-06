'use client';

import { Invoice } from '@/lib/mockData';
import Image from 'next/image';

interface InvoiceListProps {
    invoices: Invoice[];
    onPay: (invoice: Invoice) => void;
}

export default function InvoiceList({ invoices, onPay }: InvoiceListProps) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('es-BO', {
            style: 'currency',
            currency: 'BOB',
        }).format(amount);
    };

    const pendingInvoices = invoices.filter(i => i.status === 'pendiente');
    const paidInvoices = invoices.filter(i => i.status === 'pagado');

    return (
        <div className="w-full space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card p-6 border-l-4 border-blue-900">
                    <h3 className="text-slate-500 text-sm font-medium uppercase">Por Pagar</h3>
                    <p className="text-3xl font-bold text-slate-800 mt-1">
                        {formatCurrency(pendingInvoices.reduce((acc, curr) => acc + curr.amount, 0))}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">{pendingInvoices.length} facturas</p>
                </div>
                <div className="card p-6 border-l-4 border-emerald-600">
                    <h3 className="text-slate-500 text-sm font-medium uppercase">Pagado (Mes)</h3>
                    <p className="text-3xl font-bold text-slate-800 mt-1">
                        {formatCurrency(paidInvoices.reduce((acc, curr) => acc + curr.amount, 0))}
                    </p>
                </div>
            </div>

            <div className="card overflow-hidden">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                    <h2 className="text-lg font-semibold text-slate-800">Mis Facturas</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider border-b border-slate-200">
                                <th className="px-6 py-3 font-semibold text-left">Servicio</th>
                                <th className="px-6 py-3 font-semibold text-left">Periodo</th>
                                <th className="px-6 py-3 font-semibold text-left">Vencimiento</th>
                                <th className="px-6 py-3 font-semibold text-right">Monto</th>
                                <th className="px-6 py-3 font-semibold text-center">Estado</th>
                                <th className="px-6 py-3 font-semibold text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                            {invoices.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                                        No hay facturas registradas.
                                    </td>
                                </tr>
                            ) : (
                                invoices.map((invoice) => (
                                    <tr key={invoice.id} className="hover:bg-slate-50 transition-colors align-middle">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-slate-900">{invoice.service}</div>
                                            <div className="text-xs text-slate-400 md:hidden">{invoice.id}</div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{invoice.period}</td>
                                        <td className="px-6 py-4 text-slate-600">{new Date(invoice.dueDate).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 text-right font-bold text-slate-800">
                                            {formatCurrency(invoice.amount)}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span
                                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${invoice.status === 'pendiente'
                                                    ? 'bg-amber-100 text-amber-800'
                                                    : 'bg-emerald-100 text-emerald-800'
                                                    }`}
                                            >
                                                {invoice.status === 'pendiente' ? 'Pendiente' : 'Pagado'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-center items-center">
                                                {invoice.status === 'pendiente' ? (
                                                    <button
                                                        onClick={() => onPay(invoice)}
                                                        className="text-sm bg-blue-900 hover:bg-blue-800 text-white py-1.5 px-4 rounded shadow-sm transition-colors"
                                                    >
                                                        Pagar
                                                    </button>
                                                ) : (
                                                    <div className="w-8 h-8 flex items-center justify-center bg-emerald-50 rounded-full">
                                                        <Image
                                                            src="/Image/iconos/check.svg"
                                                            alt="Pagado"
                                                            width={20}
                                                            height={20}
                                                            className="block"
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
