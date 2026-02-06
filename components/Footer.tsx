export default function Footer() {
    return (
        <footer className="py-6 px-8 border-t border-slate-200 bg-white">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                <p>&copy; 2024 Facturando EsApp. Todos los derechos reservados.</p>
                <div className="flex items-center gap-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-blue-900 transition-colors">Privacidad</a>
                    <a href="#" className="hover:text-blue-900 transition-colors">Términos</a>
                    <a href="#" className="hover:text-blue-900 transition-colors">Soporte</a>
                </div>
            </div>
        </footer>
    );
}
