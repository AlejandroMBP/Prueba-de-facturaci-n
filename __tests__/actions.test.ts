import { verifyCustomerAction } from '@/app/actions';

jest.mock('@/lib/mockData', () => ({
    MOCK_CUSTOMERS: [
        { id: '123', name: 'Test User', email: 'test@test.com' },
        { id: '999', name: 'Another User', email: 'other@test.com' }
    ],
    MOCK_INVOICES: []
}));

describe('verifyCustomerAction', () => {
    it('should return success true for existing customer ID', async () => {
        const result = await verifyCustomerAction('123');
        expect(result).toEqual({ success: true });
    });

    it('should return success true for another existing customer ID', async () => {
        const result = await verifyCustomerAction('999');
        expect(result).toEqual({ success: true });
    });

    it('should return error for non-existing customer ID', async () => {
        const result = await verifyCustomerAction('000');
        expect(result).toEqual({ success: false, error: 'Código de cliente no encontrado' });
    });
});
