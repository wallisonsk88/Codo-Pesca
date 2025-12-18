import { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './Sidebar';

export default function MainLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-sand-50/80 flex flex-col md:flex-row">
            {/* Mobile Header */}
            <div className="md:hidden bg-ocean-900 text-white p-4 flex items-center justify-between sticky top-0 z-40 shadow-md">
                <h1 className="font-bold text-lg">Codó Pesca</h1>
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="p-2 hover:bg-ocean-800 rounded-lg transition-colors"
                >
                    <Menu className="w-6 h-6" />
                </button>
            </div>

            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            <div className="flex-1 md:ml-64 min-h-screen transition-all duration-300">
                {children}
            </div>
        </div>
    );
}
