import { Link } from 'react-router-dom';
import { Anchor, Fish, Map } from 'lucide-react';

export default function Landing() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-ocean-900 via-ocean-800 to-teal-900 text-white flex flex-col">
            <header className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
                <div className="flex items-center gap-3">
                    <div className="bg-teal-500 p-2 rounded-xl">
                        <Anchor className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="font-bold text-2xl tracking-wide">Codó Pesca</h1>
                </div>
                <div className="space-x-4">
                    <Link to="/login" className="px-4 py-2 hover:text-teal-300 transition-colors">Entrar</Link>
                    <Link to="/register" className="px-6 py-2 bg-teal-500 rounded-full font-bold hover:bg-teal-400 transition-colors shadow-lg shadow-teal-900/50">
                        Criar Conta
                    </Link>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-8 max-w-4xl mx-auto">
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <h2 className="text-5xl md:text-7xl font-black leading-tight">
                        Descubra os Melhores <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
                            Pontos de Pesca
                        </span>
                    </h2>
                    <p className="text-xl text-ocean-200 max-w-2xl mx-auto">
                        Registre suas capturas, encontre locais secretos e compartilhe sua jornada com a comunidade de pesca de Codó.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-6 pt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                    <Link to="/register" className="px-8 py-4 bg-white text-ocean-900 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl flex items-center gap-2">
                        <Fish className="w-5 h-5" />
                        Começar Agora
                    </Link>
                    <Link to="/login" className="px-8 py-4 bg-ocean-800/50 backdrop-blur-sm border border-ocean-700 text-white rounded-2xl font-bold text-lg hover:bg-ocean-800 transition-all flex items-center gap-2">
                        <Map className="w-5 h-5" />
                        Acessar Mapa
                    </Link>
                </div>
            </main>

            <footer className="p-6 text-center text-ocean-400 text-sm">
                © 2024 Codó Pesca. Todos os direitos reservados.
            </footer>
        </div>
    );
}
