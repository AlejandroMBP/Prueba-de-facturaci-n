'use client';

import Image from 'next/image';
import { Invoice } from '@/lib/mockData';

interface ServiceListProps {
    invoices: Invoice[];
}

const PROVIDER_LOGOS: Record<string, string> = {
    'Tigo': '/Image/logos/tigo.webp',
    'Entel': '/Image/logos/entel.webp',
    'DELAPAZ': '/Image/logos/delapaz.webp',
    'EPSAS': '/Image/logos/epsas.webp',
    'YPFB': '/Image/logos/logo-ypfb.webp',
};

export default function ServiceList({ invoices }: ServiceListProps) {
    const services = Array.from(new Set(invoices.map(i => i.service))).map(serviceName => {
        return invoices.find(i => i.service === serviceName)!;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Mis Servicios</h2>
                    <p className="text-slate-500 mt-1">Servicios activos y suscripciones contratadas.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => {
                    const logoSrc = PROVIDER_LOGOS[service.provider] || '/Image/logos/tigo.webp'; // Fallback

                    return (
                        <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group">
                            <div className="h-2 bg-blue-900 w-full"></div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-slate-100 p-1 bg-white">
                                        <Image
                                            src={logoSrc}
                                            alt={service.provider}
                                            fill
                                            className="object-contain p-1"
                                        />
                                    </div>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                                        Activo
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold text-slate-900 mb-1">{service.provider}</h3>
                                <p className="text-slate-600 font-medium mb-4 text-sm">{service.service}</p>

                                <div className="space-y-3 pt-4 border-t border-slate-100">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Estado</span>
                                        <span className="text-slate-900 font-medium">Conectado</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Última factura</span>
                                        <span className="text-slate-900 font-medium">{service.period}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
