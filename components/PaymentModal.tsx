'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Invoice } from '@/lib/mockData';
import { payInvoiceAction } from '@/app/actions';

interface PaymentModalProps {
    invoice: Invoice | null;
    isOpen: boolean;
    onClose: () => void;
    onPaymentSuccess: (invoiceId: string) => void;
}

export default function PaymentModal({ invoice, isOpen, onClose, onPaymentSuccess }: PaymentModalProps) {
    const [mounted, setMounted] = useState(false);
    const [step, setStep] = useState<'verify' | 'confirm'>('verify');
    const [customerIdInput, setCustomerIdInput] = useState('');
    const [error, setError] = useState('');
    const [verifying, setVerifying] = useState(false);

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            setSuccess(false);
            setLoading(false);
            setStep('verify');
            setCustomerIdInput('');
            setError('');
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const handleVerifyCustomer = async () => {
        if (!customerIdInput.trim()) {
            setError('Por favor ingrese el código de cliente');
            return;
        }

        setVerifying(true);
        setError('');

        try {
            const { verifyCustomerAction } = await import('@/app/actions');
            const result = await verifyCustomerAction(customerIdInput);

            if (result.success) {
                setStep('confirm');
            } else {
                setError(result.error || 'Error de validación');
            }
        } catch (err) {
            setError('Ocurrió un error al verificar');
        } finally {
            setVerifying(false);
        }
    };

    const handleConfirmPayment = async () => {
        if (!invoice) return;
        setLoading(true);
        try {
            const result = await payInvoiceAction(invoice.id);
            if (result.success) {
                setSuccess(true);
                setTimeout(() => {
                    onPaymentSuccess(invoice.id);
                    onClose();
                }, 1500);
            }
        } catch (error) {
        } finally {
            if (!success) setLoading(false);
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('es-BO', {
            style: 'currency',
            currency: 'BOB',
        }).format(amount);
    };

    if (!mounted || !isOpen || !invoice) return null;

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                onClick={!loading && !success ? onClose : undefined}
            ></div>

            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl relative z-10 overflow-hidden transform transition-all animate-fade-in border border-white/20">

                {success ? (
                    <div className="flex flex-col items-center justify-center py-12 px-8 text-center">
                        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6 animate-fade-up">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                                <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">¡Pago Exitoso!</h3>
                        <p className="text-slate-500 max-w-xs mx-auto">
                            Su transacción ha sido procesada correctamente.
                        </p>
                    </div>
                ) : step === 'verify' ? (
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-slate-900">Verificar Cliente</h3>
                            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <p className="text-slate-600 mb-6 bg-blue-50 p-4 rounded-xl text-sm border border-blue-100">
                            Por seguridad, ingrese su <strong>Código de Cliente</strong> para autorizar el pago de este servicio.
                        </p>

                        <div className="mb-6">
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Código de Cliente</label>
                            <input
                                type="text"
                                placeholder="Ej: 123"
                                value={customerIdInput}
                                onChange={(e) => setCustomerIdInput(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                            />
                            {error && <p className="mt-2 text-sm text-red-600 font-medium animate-pulse">{error}</p>}
                        </div>

                        <button
                            onClick={handleVerifyCustomer}
                            disabled={verifying}
                            className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-blue-900/20 disabled:opacity-70 flex justify-center items-center"
                        >
                            {verifying ? 'Verificando...' : 'Verificar y Continuar'}
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900">Confirmar Pago</h3>
                                <p className="text-sm text-slate-500 mt-0.5">Revise los detalles de la transacción</p>
                            </div>
                            <button
                                onClick={onClose}
                                disabled={loading}
                                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-50 rounded-lg transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="p-6">
                            <div className="bg-slate-50 rounded-xl p-5 mb-8 border border-slate-200 space-y-4">
                                <div className="flex justify-between items-start">
                                    <span className="text-slate-500 text-sm font-medium">Servicio</span>
                                    <span className="font-semibold text-slate-900 text-right">{invoice.service}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-500 text-sm font-medium">Periodo</span>
                                    <span className="text-slate-700 font-medium">{invoice.period}</span>
                                </div>
                                <div className="border-t border-slate-200/60 my-2"></div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-800 font-bold">Total a Pagar</span>
                                    <span className="text-3xl font-bold text-blue-900 tracking-tight">{formatCurrency(invoice.amount)}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={onClose}
                                    disabled={loading}
                                    className="px-4 py-3 bg-white border border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 hover:border-slate-300 hover:text-slate-800 transition-all shadow-sm"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleConfirmPayment}
                                    disabled={loading}
                                    className="btn-primary w-full shadow-lg shadow-blue-900/20 py-3 rounded-xl flex justify-center items-center font-bold"
                                >
                                    {loading ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Procesando...
                                        </>
                                    ) : (
                                        'Pagar Ahora'
                                    )}
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>,
        document.body
    );
}
