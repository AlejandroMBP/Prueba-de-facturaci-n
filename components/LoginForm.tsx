'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAction } from '@/app/actions';
import Image from 'next/image';
import Link from 'next/link';

export default function LoginForm() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const formData = new FormData(e.currentTarget);

        try {
            const result = await loginAction(formData);

            if (result.success && result.customer) {
                router.push(`/dashboard/${result.customer.id}`);
            } else {
                setError(result.error || 'Autenticación fallida');
                setIsLoading(false);
            }
        } catch (err) {
            setError('Ocurrió un error inesperado');
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md px-4 sm:px-8">
            <div className="mb-8 animate-fade-right">
                <h1 className="text-4xl font-bold text-amber-50 tracking-tight mb-3">Bienvenido</h1>
                <p className="text-slate-200 text-lg">Ingresa a tu cuenta para gestionar tus facturas.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
                <button type="button" className="flex items-center justify-center py-3 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-all gap-2 backdrop-blur-sm group">
                    <Image
                        src="/Image/iconos/google.svg"
                        alt="Google"
                        height={25}
                        width={25}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                    />
                    <span className="text-sm font-medium text-slate-200 group-hover:text-white">Google</span>
                </button>
                <button type="button" className="flex items-center justify-center py-3 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-all gap-2 backdrop-blur-sm group">
                    <Image
                        src="/Image/iconos/microsoft.svg"
                        alt="Microsoft"
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                        height={25}
                        width={25}
                    />
                    <span className="text-sm font-medium text-slate-200 group-hover:text-white">Microsoft</span>
                </button>
            </div>

            <div className="relative mb-8 animate-fade-in" style={{ animationDelay: '150ms' }}>
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-blue-950 text-slate-400">O continúa con</span>
                </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-5 animate-fade-up" style={{ animationDelay: '200ms' }}>
                <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium text-slate-200 ml-1">
                        Correo Electrónico
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@admin.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-lg text-slate-900 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 shadow-sm"
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between items-center ml-1">
                        <label htmlFor="password" className="block text-sm font-medium text-slate-200">
                            Contraseña
                        </label>
                        <Link href="#" className="text-sm font-medium text-blue-200 hover:text-white transition-colors">
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-lg text-slate-900 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 shadow-sm"
                    />
                </div>

                {error && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 animate-shake">
                        <svg className="w-5 h-5 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-sm text-red-200 font-medium">{error}</p>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="
                        w-full py-4 text-lg font-bold rounded-xl mt-4
                        bg-linear-to-r from-white to-slate-100
                        text-blue-950
                        border border-slate-200/80
                        shadow-lg shadow-blue-900/40

                        transition-all duration-200 ease-out
                        hover:-translate-y-0.5
                        hover:shadow-xl hover:shadow-blue-900/50
                        hover:from-slate-50 hover:to-white

                        focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950

                        active:translate-y-0 active:scale-[0.99]

                        disabled:opacity-70 disabled:cursor-not-allowed
                    "
                >
                    {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-5 w-5 text-blue-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Iniciando...
                        </span>
                    ) : (
                        "Iniciar Sesión"
                    )}
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/10 animate-fade-in" style={{ animationDelay: '300ms' }}>
                <p className="text-center text-slate-400 text-sm">
                    ¿No tienes una cuenta? <a href="#" className="text-amber-50 font-medium hover:text-white hover:underline transition-colors">Regístrate aquí</a>
                </p>
            </div>
        </div>
    );
}
