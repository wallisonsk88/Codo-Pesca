import { useState, useEffect } from 'react';
import { Search, Utensils, Zap, Sprout, X, ChefHat, Plus } from 'lucide-react';
import BaitForm from '../components/BaitForm';

export default function BaitCatalog() {
    const [baits, setBaits] = useState([]);
    const [filter, setFilter] = useState('Todas');
    const [selectedBait, setSelectedBait] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const query = filter === 'Todas' ? '' : `?type=${filter}`;
        setLoading(true);
        fetch(`http://localhost:5000/api/baits${query}`)
            .then(res => {
                if (!res.ok) throw new Error('Falha ao buscar iscas');
                return res.json();
            })
            .then(data => {
                setBaits(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [filter]);

    const handleCreateBait = async (newBait) => {
        try {
            const res = await fetch('http://localhost:5000/api/baits', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newBait)
            });

            if (res.ok) {
                const created = await res.json();
                setBaits([...baits, created]);
            }
        } catch (error) {
            console.error("Erro ao criar isca", error);
        }
    };

    const tabs = [
        { id: 'Todas', label: 'Todas', icon: Search },
        { id: 'Massa', label: 'Massas', icon: ChefHat },
        { id: 'Artificial', label: 'Artificiais', icon: Zap },
        { id: 'Natural', label: 'Naturais', icon: Sprout },
    ];

    return (
        <div className="p-8">
            <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-ocean-900 flex items-center gap-3">
                        <Utensils className="w-8 h-8 text-ocean-600" />
                        Catálogo de Iscas
                    </h1>
                    <p className="text-ocean-600 mt-1">Descubra e crie novas iscas para sua pesca.</p>
                </div>
                <button
                    onClick={() => setIsFormOpen(true)}
                    className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-teal-600/20 transition-all hover:-translate-y-0.5"
                >
                    <Plus className="w-5 h-5" />
                    Nova Isca
                </button>
            </header>

            {/* Tabs de Filtro */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setFilter(tab.id)}
                        className={`
                            flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all whitespace-nowrap
                            ${filter === tab.id
                                ? 'bg-ocean-600 text-white shadow-lg shadow-ocean-600/30 ring-2 ring-ocean-600 ring-offset-2 ring-offset-sand-50'
                                : 'bg-white text-ocean-600 hover:bg-ocean-50 border border-ocean-100'}
                        `}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Grid de Iscas */}
            {loading ? (
                <div className="text-center py-20 text-ocean-400">Carregando catálogo...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {baits.map(bait => (
                        <div
                            key={bait.id}
                            onClick={() => setSelectedBait(bait)}
                            className="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group border border-ocean-100 overflow-hidden flex flex-col h-full"
                        >
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={bait.image}
                                    alt={bait.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-2 right-2">
                                    <span className="bg-white/90 backdrop-blur text-ocean-800 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                                        {bait.type}
                                    </span>
                                </div>
                            </div>
                            <div className="p-5 flex-1 flex flex-col">
                                <h3 className="font-bold text-lg text-ocean-900 mb-2">{bait.name}</h3>
                                <p className="text-sm text-ocean-600 line-clamp-2 mb-4 flex-1">{bait.description}</p>

                                <div className="flex flex-wrap gap-1 mb-3">
                                    {bait.targetSpecies.slice(0, 3).map(fish => (
                                        <span key={fish} className="bg-ocean-50 text-ocean-700 text-[10px] font-semibold px-2 py-0.5 rounded border border-ocean-100">
                                            {fish}
                                        </span>
                                    ))}
                                    {bait.targetSpecies.length > 3 && (
                                        <span className="text-[10px] text-ocean-400 font-semibold px-1">+{bait.targetSpecies.length - 3}</span>
                                    )}
                                </div>

                                {bait.recipe && (
                                    <div className="mt-auto pt-3 border-t border-ocean-50 text-center">
                                        <span className="text-teal-600 text-sm font-bold flex items-center justify-center gap-1 group-hover:gap-2 transition-all">
                                            <ChefHat className="w-4 h-4" /> Ver Receita
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal de Detalhes / Receita */}
            {selectedBait && (
                <div className="fixed inset-0 bg-ocean-900/60 flex items-center justify-center p-4 z-[60] backdrop-blur-sm" onClick={() => setSelectedBait(null)}>
                    <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-200" onClick={e => e.stopPropagation()}>
                        <div className="relative h-48">
                            <img
                                src={selectedBait.image}
                                alt={selectedBait.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/90 to-transparent flex flex-col justify-end p-6">
                                <span className="text-teal-300 font-bold text-xs uppercase tracking-wider mb-1">{selectedBait.type}</span>
                                <h2 className="text-2xl font-bold text-white">{selectedBait.name}</h2>
                            </div>
                            <button onClick={() => setSelectedBait(null)} className="absolute top-4 right-4 bg-black/40 text-white p-1 rounded-full hover:bg-black/60 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 max-h-[60vh] overflow-y-auto">
                            <div className="mb-6">
                                <h3 className="font-bold text-ocean-900 mb-2">Descrição</h3>
                                <p className="text-ocean-700 text-sm leading-relaxed">{selectedBait.description}</p>
                            </div>

                            <div className="mb-6">
                                <h3 className="font-bold text-ocean-900 mb-2">Peixes Alvo</h3>
                                <div className="flex flex-wrap gap-2">
                                    {selectedBait.targetSpecies.map(fish => (
                                        <span key={fish} className="bg-ocean-100 text-ocean-800 text-xs font-semibold px-3 py-1 rounded-full">
                                            {fish}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {selectedBait.recipe && (
                                <div className="bg-sand-50 rounded-xl p-5 border border-sand-200">
                                    <h3 className="font-bold text-ocean-900 mb-4 flex items-center gap-2">
                                        <ChefHat className="w-5 h-5 text-orange-500" />
                                        Receita da Massa
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <h4 className="text-xs font-bold text-ocean-500 uppercase tracking-wider mb-2">Ingredientes</h4>
                                            <ul className="list-disc list-inside text-sm text-ocean-800 space-y-1">
                                                {selectedBait.recipe.ingredients.map((ing, i) => (
                                                    <li key={i}>{ing}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-bold text-ocean-500 uppercase tracking-wider mb-2">Modo de Preparo</h4>
                                            <p className="text-sm text-ocean-800 leading-relaxed bg-white p-3 rounded-lg border border-sand-100">
                                                {selectedBait.recipe.preparation}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <BaitForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSave={handleCreateBait}
            />
        </div>
    );
}
