import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, Fish, BookOpen, Utensils, LogOut, Anchor, X, Trophy, User } from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
    const { logout, user } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navItems = [
        { path: '/dashboard', label: 'Dashboard', icon: Home },
        { path: '/guide', label: 'Guia de Espécies', icon: BookOpen },
        { path: '/baits', label: 'Catálogo de Iscas', icon: Utensils },
        { path: '/ranking', label: 'Ranking', icon: Trophy },
        { path: '/profile', label: 'Meu Perfil', icon: User },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
                    onClick={onClose}
                />
            )}

            <aside className={`
                w-64 bg-ocean-900 h-screen fixed left-0 top-0 text-white flex flex-col shadow-2xl z-50
                transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                <div className="p-6 border-b border-ocean-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-ocean-600 p-2 rounded-xl">
                            <Anchor className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="font-bold text-xl tracking-wide">Codó Pesca</h1>
                            <p className="text-xs text-ocean-300">Explore & Registre</p>
                        </div>
                    </div>
                    {/* Close button for mobile */}
                    <button onClick={onClose} className="md:hidden text-ocean-300 hover:text-white">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <nav className="flex-1 p-4 space-y-2 mt-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => onClose()} // Close sidebar on mobile when link clicked
                            className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 group
                                ${isActive(item.path)
                                    ? 'bg-ocean-700 text-white shadow-lg shadow-ocean-900/50 translate-x-1'
                                    : 'text-ocean-200 hover:bg-ocean-800 hover:text-white'
                                }`}
                        >
                            <item.icon className={`w-5 h-5 ${isActive(item.path) ? 'text-teal-400' : 'text-ocean-400 group-hover:text-teal-300'}`} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-ocean-800 bg-ocean-950/30">
                    <div className="flex items-center gap-3 mb-4 px-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-teal-500 to-ocean-500 flex items-center justify-center font-bold text-sm shadow-inner uppercase">
                            {user?.name?.substring(0, 2) || 'US'}
                        </div>
                        <div className="overflow-hidden">
                            <p className="font-bold text-sm truncate">{user?.name}</p>
                            <p className="text-xs text-ocean-400 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="w-full flex items-center justify-center gap-2 p-2 rounded-lg bg-ocean-800 hover:bg-coral-500/20 hover:text-coral-400 text-ocean-300 transition-colors text-sm font-medium"
                    >
                        <LogOut className="w-4 h-4" />
                        Sair da Conta
                    </button>
                </div>
            </aside>
        </>
    );
}
