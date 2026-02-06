'use server';

import { MOCK_CUSTOMERS, MOCK_INVOICES, Customer, Invoice } from '@/lib/mockData';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loginAction(formDataOrId: FormData | string) {
    await new Promise(resolve => setTimeout(resolve, 800));

    let email = '';
    let password = '';
    let isAutoLogin = false;

    if (typeof formDataOrId === 'string') {
        const customer = MOCK_CUSTOMERS.find(c => c.id === formDataOrId);
        return { success: !!customer, customer };
    } else {
        email = formDataOrId.get('email') as string;
        password = formDataOrId.get('password') as string;
    }

    if (email === 'admin@admin.com' && password === '123456') {
        const customer = MOCK_CUSTOMERS.find(c => c.id === '123'); // Marcos
        return { success: true, customer };
    }

    const customer = MOCK_CUSTOMERS.find(c => c.email === email && c.password === password);
    if (customer) {
        return { success: true, customer };
    }

    return { success: false, error: 'Credenciales inválidas' };
}

export async function verifyCustomerAction(customerId: string) {
    await new Promise(resolve => setTimeout(resolve, 500));


    const customer = MOCK_CUSTOMERS.find(c => c.id === customerId);

    if (customer) {
        return { success: true };
    }

    return { success: false, error: 'Código de cliente no encontrado' };
}

export async function getInvoicesAction(customerId: string): Promise<Invoice[]> {
    await delay(600);
    return MOCK_INVOICES.filter((invoice) => invoice.customerId === customerId);
}

export async function payInvoiceAction(invoiceId: string): Promise<{ success: boolean; error?: string }> {
    await delay(1500);
    return { success: true };
}
