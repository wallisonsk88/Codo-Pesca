import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, Fish, Map as MapIcon, List, X } from 'lucide-react';
import CatchCard from '../components/CatchCard';
import CatchForm from '../components/CatchForm';
import FishingMap from '../components/FishingMap';

export default function Dashboard() {
    const { user } = useAuth();
    const [catches, setCatches] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
    const [newCatchLocation, setNewCatchLocation] = useState(null);
    const [isPickingLocation, setIsPickingLocation] = useState(false);
    const [loading, setLoading] = useState(true);

    // Load catches
    useEffect(() => {
        fetchCatches();
    }, []);

    const fetchCatches = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/catches');
            const data = await res.json();
            setCatches(data);
        } catch (error) {
            console.error('Failed to fetch catches', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddCatch = async (newCatch) => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/catches', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ ...newCatch, userId: user.id }),
            });
            if (res.ok) {
                const saved = await res.json();
                setCatches([saved, ...catches]); // Update grid immediately

                // Reset picking state
                setNewCatchLocation(null);
                setIsPickingLocation(false);
                setIsFormOpen(false); // Close modal
            } else {
                alert('Erro ao salvar: Você precisa estar logado.');
            }
        } catch (error) {
            console.error('Error adding catch', error);
        }
    };

    const handleDeleteCatch = async (id) => {
        if (!confirm('Tem certeza que deseja excluir esta captura?')) return;

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:5000/api/catches/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (res.ok) {
                setCatches(prev => prev.filter(c => c.id !== id));
            } else {
                alert('Erro ao excluir: Você precisa estar logado ou ter permissão.');
            }
        } catch (error) {
            console.error('Error deleting catch', error);
        }
    };

    const toggleLocationPicker = () => {
        if (!isFormOpen) setIsFormOpen(true);
        // Toggle picking mode
        const nextState = !isPickingLocation;
        setIsPickingLocation(nextState);

        // If enabling picker, switch to map view
        if (nextState) {
            setViewMode('map');
            setIsFormOpen(false); // Temporarily hide modal to pick
        } else {
            setIsFormOpen(true); // Return to modal
        }
    };

    return (
        <div className="min-h-screen bg-sand-50/50">
            <main className="max-w-6xl mx-auto p-6">
                {/* Stats / Header */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-ocean-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
                        <div className="absolute right-0 top-0 opacity-10 transform translate-x-4 -translate-y-4 transition-transform group-hover:scale-110">
                            <Fish className="w-32 h-32" />
                        </div>
                        <p className="text-ocean-300 text-sm font-medium mb-1">Total de Capturas</p>
                        <h2 className="text-4xl font-bold">{catches.length}</h2>
                        <p className="text-xs text-ocean-400 mt-2">Peixes registrados</p>
                    </div>

                    {/* Map Toggle Card */}
                    <div
                        onClick={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
                        className="md:col-span-2 bg-gradient-to-r from-teal-600 to-ocean-600 rounded-2xl p-6 text-white shadow-xl cursor-pointer hover:shadow-2xl transition-all flex items-center justify-between group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold flex items-center gap-2">
                                {viewMode === 'map' ? <List /> : <MapIcon />}
                                {viewMode === 'map' ? 'Ver Lista de Peixes' : 'Ver Mapa de Capturas'}
                            </h3>
                            <p className="text-teal-100 text-sm mt-1">
                                {viewMode === 'map' ? 'Voltar para a lista' : 'Visualize seus pontos de pesca no mapa'}
                            </p>
                        </div>
                        <MapIcon className={`w-16 h-16 opacity-20 transform transition-transform duration-500 ${viewMode !== 'map' ? 'scale-110 rotate-12' : 'scale-100'}`} />
                    </div>
                </div>

                {/* Content Area: Map or List */}
                {viewMode === 'map' && (
                    <div className="mb-8 animate-in fade-in slide-in-from-top-4">
                        <FishingMap
                            catches={catches}
                            isSelecting={isPickingLocation}
                            selectedLocation={newCatchLocation}
                            onLocationSelect={(loc) => {
                                setNewCatchLocation(loc);
                                setIsPickingLocation(false);
                                setIsFormOpen(true); // Re-open form with location
                            }}
                        />
                        <p className="text-center text-sm text-ocean-500 mt-2 flex items-center justify-center gap-2">
                            <MapIcon className="w-4 h-4" />
                            {isPickingLocation ? 'Clique no local da captura...' : 'Pinos mostram suas capturas recentes.'}
                        </p>
                    </div>
                )}

                {viewMode === 'list' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Add Button Card */}
                        <button
                            onClick={() => setIsFormOpen(true)}
                            className="h-[200px] rounded-2xl border-2 border-dashed border-ocean-200 flex flex-col items-center justify-center text-ocean-400 hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50 transition-all group"
                        >
                            <div className="p-4 rounded-full bg-ocean-50 group-hover:bg-teal-100 transition-colors mb-3">
                                <Plus className="w-8 h-8" />
                            </div>
                            <span className="font-medium">Registrar Nova Captura</span>
                        </button>

                        {loading ? (
                            <p className="text-ocean-500 col-span-2">Carregando capturas...</p>
                        ) : (
                            catches.map(fish => (
                                <CatchCard key={fish.id} data={fish} onDelete={handleDeleteCatch} />
                            ))
                        )}
                    </div>
                )}
            </main>

            {/* Custom Modal for CatchForm to support map picking flow */}
            {isFormOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden relative flex flex-col max-h-[90vh]">
                        {/* Header */}
                        <div className="bg-ocean-900 p-4 flex justify-between items-center text-white shrink-0">
                            <h3 className="font-bold flex items-center gap-2"><Fish className="w-5 h-5 text-teal-400" /> Nova Captura</h3>
                            <button onClick={() => setIsFormOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X className="w-5 h-5" /></button>
                        </div>

                        <div className="p-6 overflow-y-auto">
                            <button
                                type="button"
                                onClick={toggleLocationPicker}
                                className="w-full mb-4 flex items-center justify-center gap-2 text-sm text-teal-600 bg-teal-50 py-3 rounded-xl hover:bg-teal-100 transition-colors border border-teal-200 font-bold"
                            >
                                <MapIcon className="w-4 h-4" />
                                {newCatchLocation ? 'Local Definido (Clique para alterar)' : 'Marcar Local no Mapa'}
                            </button>

                            <CatchForm
                                onAdd={handleAddCatch}
                                locationPicked={newCatchLocation}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
