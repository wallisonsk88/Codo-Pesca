import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, Fish, Map as MapIcon, X, Camera, AlertTriangle } from 'lucide-react';
import CatchCard from '../components/CatchCard';
import CatchForm from '../components/CatchForm';
import ScenicSpotForm from '../components/ScenicSpotForm';
import DangerousSpotForm from '../components/DangerousSpotForm';
import FishingMap from '../components/FishingMap';
import ImageDetailModal from '../components/ImageDetailModal';

export default function Dashboard() {
    const { user } = useAuth();
    const [catches, setCatches] = useState([]);
    const [scenicSpots, setScenicSpots] = useState([]);
    const [dangerousSpots, setDangerousSpots] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isScenicFormOpen, setIsScenicFormOpen] = useState(false);
    const [isDangerousFormOpen, setIsDangerousFormOpen] = useState(false);
    const [newCatchLocation, setNewCatchLocation] = useState(null);
    const [isPickingLocation, setIsPickingLocation] = useState(false);
    const [pickingMode, setPickingMode] = useState('catch'); // 'catch', 'scenic', or 'dangerous'
    const [loading, setLoading] = useState(true);
    const [selectedDetailItem, setSelectedDetailItem] = useState(null);

    // Load catches and spots
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [catchesRes, spotsRes, dangerousRes] = await Promise.all([
                fetch('http://localhost:5000/api/catches'),
                fetch('http://localhost:5000/api/scenic-spots'),
                fetch('http://localhost:5000/api/dangerous-spots')
            ]);
            const catchesData = await catchesRes.json();
            const spotsData = await spotsRes.json();
            const dangerousData = await dangerousRes.json();

            // Ensure data is array before setting state
            setCatches(Array.isArray(catchesData) ? catchesData : []);
            setScenicSpots(Array.isArray(spotsData) ? spotsData : []);
            setDangerousSpots(Array.isArray(dangerousData) ? dangerousData : []);
        } catch (error) {
            console.error('Failed to fetch data', error);
            setCatches([]);
            setScenicSpots([]);
            setDangerousSpots([]);
        } finally {
            setLoading(false);
        }
    };

    const [editingItem, setEditingItem] = useState(null);

    // ... fetchData is above ...

    const handleEditCatch = (item) => {
        setEditingItem(item);
        setNewCatchLocation({ lat: item.latitude, lng: item.longitude }); // Set location for map if needed
        setIsFormOpen(true);
    };

    const handleEditSpot = (item, type) => {
        setEditingItem(item);
        setNewCatchLocation({ lat: item.latitude, lng: item.longitude });
        if (type === 'scenic') {
            setIsScenicFormOpen(true);
        } else if (type === 'dangerous') {
            setIsDangerousFormOpen(true);
        } else {
            setIsFormOpen(true); // Default to catch or if type is catch
        }
    };

    const handleAddCatch = async (catchData) => {
        try {
            const token = localStorage.getItem('token');

            if (editingItem) {
                // Update existing catch
                const res = await fetch(`http://localhost:5000/api/catches/${editingItem.id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(catchData)
                });

                if (res.ok) {
                    const updatedCatch = await res.json();
                    setCatches(prev => prev.map(c => c.id === updatedCatch.id ? updatedCatch : c));
                    setIsFormOpen(false);
                    setEditingItem(null);
                    setNewCatchLocation(null);
                } else {
                    alert('Erro ao atualizar captura');
                }
            } else {
                // Create new catch
                const res = await fetch('http://localhost:5000/api/catches', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ ...catchData, userId: user.id })
                });

                if (res.ok) {
                    const newCatch = await res.json();
                    setCatches(prev => [newCatch, ...prev]);
                    setIsFormOpen(false);
                    setNewCatchLocation(null);
                    setIsPickingLocation(false);
                } else {
                    alert('Erro ao registrar captura');
                }
            }

        } catch (error) {
            console.error('Error saving catch', error);
        }
    };
    const handleAddScenicSpot = async (newSpot) => {
        try {
            const token = localStorage.getItem('token');
            if (editingItem) {
                // Update
                const res = await fetch(`http://localhost:5000/api/scenic-spots/${editingItem.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify(newSpot)
                });
                if (res.ok) {
                    const saved = await res.json();
                    setScenicSpots(prev => prev.map(s => s.id === saved.id ? saved : s));
                    setIsScenicFormOpen(false);
                    setNewCatchLocation(null);
                    setEditingItem(null);
                }
            } else {
                // Create
                const res = await fetch('http://localhost:5000/api/scenic-spots', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify({ ...newSpot, userId: user.id }),
                });
                if (res.ok) {
                    const saved = await res.json();
                    setScenicSpots([...scenicSpots, saved]);
                    setIsScenicFormOpen(false);
                    setNewCatchLocation(null);
                    setIsPickingLocation(false);
                }
            }
        } catch (error) {
            console.error('Error adding spot', error);
        }
    };

    const handleAddDangerousSpot = async (newSpot) => {
        try {
            const token = localStorage.getItem('token');
            if (editingItem) {
                // Update
                const res = await fetch(`http://localhost:5000/api/dangerous-spots/${editingItem.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify(newSpot)
                });
                if (res.ok) {
                    const saved = await res.json();
                    setDangerousSpots(prev => prev.map(s => s.id === saved.id ? saved : s));
                    setIsDangerousFormOpen(false);
                    setNewCatchLocation(null);
                    setEditingItem(null);
                }
            } else {
                // Create
                const res = await fetch('http://localhost:5000/api/dangerous-spots', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify({ ...newSpot, userId: user.id }),
                });
                if (res.ok) {
                    const saved = await res.json();
                    setDangerousSpots([...dangerousSpots, saved]);
                    setIsDangerousFormOpen(false);
                    setNewCatchLocation(null);
                    setIsPickingLocation(false);
                }
            }
        } catch (error) {
            console.error('Error adding dangerous spot', error);
        }
    };

    const toggleLocationPicker = () => {
        if (!isFormOpen) setIsFormOpen(true);
        // Toggle picking mode
        const nextState = !isPickingLocation;
        setIsPickingLocation(nextState);
        setPickingMode('catch');

        // If enabling picker, hide modal temporarily
        if (nextState) {
            setIsFormOpen(false);
        } else {
            setIsFormOpen(true); // Return to modal
        }
    };

    const startAddScenicSpot = () => {
        setIsPickingLocation(true);
        setPickingMode('scenic');
        setIsFormOpen(false);
    };

    const startAddDangerousSpot = () => {
        setIsPickingLocation(true);
        setPickingMode('dangerous');
        setIsFormOpen(false);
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
                    {/* Main Title / Welcome Area */}
                    <div className="md:col-span-2 bg-gradient-to-r from-teal-600 to-ocean-600 rounded-2xl p-6 text-white shadow-xl flex items-center justify-between group relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/10 transition-colors" />
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold flex items-center gap-2">
                                <MapIcon />
                                Mapa de Pesca
                            </h3>
                            <p className="text-teal-100 text-sm mt-1">
                                Visualize seus pontos e adicione novas capturas
                            </p>
                        </div>
                        <MapIcon className="w-16 h-16 opacity-20 transform scale-110 rotate-12" />
                    </div>
                </div>

                {/* Content Area: Map or List */}
                {/* Content Area */}

                {/* Map Section */}
                <div className="mb-8 animate-in fade-in slide-in-from-top-4">
                    <FishingMap
                        catches={catches}
                        scenicSpots={scenicSpots}
                        dangerousSpots={dangerousSpots}
                        isSelecting={isPickingLocation}
                        selectedLocation={newCatchLocation}
                        onLocationSelect={(loc) => {
                            setNewCatchLocation(loc);
                            setIsPickingLocation(false);
                            if (pickingMode === 'catch') {
                                setIsFormOpen(true);
                            } else if (pickingMode === 'scenic') {
                                setIsScenicFormOpen(true);
                            } else {
                                setIsDangerousFormOpen(true);
                            }
                        }}
                        onViewDetails={(item) => setSelectedDetailItem(item)}
                        currentUser={user}
                        onEdit={handleEditSpot}
                    />
                    <p className="text-center text-sm text-ocean-500 mt-2 flex items-center justify-center gap-2">
                        <MapIcon className="w-4 h-4" />
                        {isPickingLocation ?
                            (pickingMode === 'catch' ? 'Clique para marcar a captura...' :
                                pickingMode === 'scenic' ? 'Clique para marcar o local bonito...' :
                                    'Clique para marcar o LOCAL PERIGOSO...')
                            : 'Pinos mostram suas capturas, locais bonitos e perigos.'}
                    </p>
                </div>

                {/* List Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Actions */}
                    <div className="flex flex-col gap-4">
                        {/* Add Catch Button */}
                        <button
                            onClick={() => setIsFormOpen(true)}
                            className="h-[90px] rounded-2xl border-2 border-dashed border-ocean-200 flex items-center justify-center gap-3 text-ocean-400 hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50 transition-all group w-full"
                        >
                            <div className="p-2 rounded-full bg-ocean-50 group-hover:bg-teal-100 transition-colors">
                                <Plus className="w-6 h-6" />
                            </div>
                            <span className="font-medium">Nova Captura</span>
                        </button>

                        {/* Add Scenic Spot Button */}
                        <button
                            onClick={startAddScenicSpot}
                            className="h-[90px] rounded-2xl border-2 border-dashed border-purple-200 flex items-center justify-center gap-3 text-purple-400 hover:border-purple-500 hover:text-purple-600 hover:bg-purple-50 transition-all group w-full"
                        >
                            <div className="p-2 rounded-full bg-purple-50 group-hover:bg-purple-100 transition-colors">
                                <Camera className="w-6 h-6" />
                            </div>
                            <span className="font-medium">Novo Local Bonito</span>
                        </button>

                        {/* Add Dangerous Spot Button */}
                        <button
                            onClick={startAddDangerousSpot}
                            className="h-[90px] rounded-2xl border-2 border-dashed border-red-200 flex items-center justify-center gap-3 text-red-500 hover:border-red-500 hover:text-red-600 hover:bg-red-50 transition-all group w-full"
                        >
                            <div className="p-2 rounded-full bg-red-50 group-hover:bg-red-100 transition-colors">
                                <AlertTriangle className="w-6 h-6" />
                            </div>
                            <span className="font-medium">Novo Local Perigoso</span>
                        </button>
                    </div>

                    {loading ? (
                        <p className="text-ocean-500 col-span-2">Carregando capturas...</p>
                    ) : (
                        catches.map(fish => (
                            <CatchCard
                                key={fish.id}
                                data={fish}
                                onDelete={() => handleEditCatch(fish)}
                                onViewDetails={(item) => setSelectedDetailItem(item)}
                                currentUser={user}
                            />
                        ))
                    )}
                </div>
            </main >

            {/* Custom Modal for CatchForm to support map picking flow */}
            {
                isFormOpen && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden relative flex flex-col max-h-[90vh]">
                            {/* Header */}
                            <div className="bg-ocean-900 p-4 flex justify-between items-center text-white shrink-0">
                                <h3 className="font-bold flex items-center gap-2"><Fish className="w-5 h-5 text-teal-400" /> Nova Captura</h3>
                                <button onClick={() => { setIsFormOpen(false); setEditingItem(null); }} className="hover:bg-white/20 p-1 rounded-full"><X className="w-5 h-5" /></button>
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
                                    initialData={editingItem}
                                />
                            </div>
                        </div>
                    </div>
                )
            }
            {/* Scenic Spot Form Modal */}
            {
                isScenicFormOpen && newCatchLocation && (
                    <ScenicSpotForm
                        location={newCatchLocation}
                        onSubmit={handleAddScenicSpot}
                        onCancel={() => {
                            setIsScenicFormOpen(false);
                            setNewCatchLocation(null);
                            setEditingItem(null);
                        }}
                        initialData={editingItem}
                    />
                )
            }

            {/* Image Detail Modal */}
            <ImageDetailModal
                data={selectedDetailItem}
                onClose={() => setSelectedDetailItem(null)}
            />
            {
                isDangerousFormOpen && newCatchLocation && (
                    <DangerousSpotForm
                        location={newCatchLocation}
                        onSubmit={handleAddDangerousSpot}
                        onCancel={() => {
                            setIsDangerousFormOpen(false);
                            setNewCatchLocation(null);
                            setEditingItem(null);
                        }}
                        initialData={editingItem}
                    />
                )
            }
        </div >
    );
}
