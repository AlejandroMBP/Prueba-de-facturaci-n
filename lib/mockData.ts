export interface Invoice {
    id: string;
    customerId: string;
    service: string;
    provider: string
    amount: number;
    dueDate: string;
    status: 'pendiente' | 'pagado';
    period: string;
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    password?: string;
}

export const MOCK_CUSTOMERS: Customer[] = [
    {
        id: '123',
        name: 'Marcos Berrios',
        email: 'admin@admin.com',
        password: '123456'
    },
    {
        id: '9933',
        name: 'Marcos Alejandro Pancata',
        email: 'admin2@admin.com',
        password: '123456'
    },
];

export const MOCK_INVOICES: Invoice[] = [
    {
        id: 'INV-001',
        customerId: '123',
        service: 'Internet Fibra Hogar 200 Mbps',
        provider: 'Tigo',
        amount: 249.0,
        dueDate: '2024-02-15',
        status: 'pendiente',
        period: 'Enero 2024',
    },
    {
        id: 'INV-002',
        customerId: '123',
        service: 'Plan Móvil 10 GB + llamadas',
        provider: 'Entel',
        amount: 119.0,
        dueDate: '2024-02-10',
        status: 'pagado',
        period: 'Enero 2024',
    },
    {
        id: 'INV-003',
        customerId: '123',
        service: 'Energía Eléctrica Domiciliaria',
        provider: 'DELAPAZ',
        amount: 98.6,
        dueDate: '2024-03-01',
        status: 'pendiente',
        period: 'Febrero 2024',
    },
    {
        id: 'INV-004',
        customerId: '123',
        service: 'Agua Potable y Alcantarillado',
        provider: 'EPSAS',
        amount: 56.4,
        dueDate: '2024-02-20',
        status: 'pendiente',
        period: 'Enero 2024',
    },
    {
        id: 'INV-005',
        customerId: '123',
        service: 'Gas Domiciliario',
        provider: 'YPFB',
        amount: 34.9,
        dueDate: '2024-02-05',
        status: 'pendiente',
        period: 'Enero 2024',
    },
    {
        id: 'INV-001',
        customerId: '9933',
        service: 'Internet Fibra Hogar 200 Mbps',
        provider: 'Tigo',
        amount: 249.0,
        dueDate: '2024-02-15',
        status: 'pendiente',
        period: 'Enero 2024',
    },
];
