'use client';

import LoginForm from '@/components/LoginForm';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen w-full flex bg-blue-950 overflow-hidden">
      <div className="w-full lg:w-[45%] xl:w-[40%] flex flex-col justify-center items-center p-8 lg:p-12 relative z-10">
        <div className="absolute top-8 left-8 flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
            <Image
              src="/Image/logo.jpeg"
              alt="Logo"
              width={32}
              height={32}
            />
          </div>
          <span className="font-bold text-amber-50 text-xl tracking-tight">Facturando</span>
        </div>

        <LoginForm />

        <div className="absolute bottom-6 text-center w-full pointer-events-none">
          <p className="text-slate-400 text-xs">© 2024 Facturando EsApp Todos los derechos reservados</p>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 bg-white relative justify-center items-center p-12">
        <Image
          src="/Image/concepto-compra.jpg"
          alt="Dashboard Preview"
          fill
          className="object-contain"
          priority
        />
      </div>
    </main>
  );
}