import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginForm from '@/components/LoginForm';

// de mock useRouter
jest.mock('next/navigation', () => ({
    useRouter: () => ({
        push: jest.fn(),
    }),
}));

// de mock server action
jest.mock('@/app/actions', () => ({
    loginAction: jest.fn().mockImplementation((formData) => {
        return Promise.resolve({ success: false, error: 'Credenciales inválidas' });
    }),
}));

describe('LoginForm', () => {
    it('renders login form correctly', () => {
        render(<LoginForm />);

        expect(screen.getByLabelText(/Correo Electrónico/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Contraseña/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Iniciar Sesión/i })).toBeInTheDocument();
    });

    it('shows error on failed login', async () => {
        render(<LoginForm />);

        fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), { target: { value: 'wrong@test.com' } });
        fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: 'wrongpass' } });
        fireEvent.click(screen.getByRole('button', { name: /Iniciar Sesión/i }));

        await waitFor(() => {
            expect(screen.getByText('Credenciales inválidas')).toBeInTheDocument();
        });
    });
});
