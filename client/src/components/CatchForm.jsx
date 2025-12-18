import { useState, useEffect } from 'react';
import { X } from 'lucide-react'; // X is unused in this component but was in previous version, can be removed if cleaner

export default function CatchForm({ onAdd, locationPicked }) {
    const [species, setSpecies] = useState('');
    const [weight, setWeight] = useState('');
    const [location, setLocation] = useState('');
    const [image, setImage] = useState('');
    const [latitude, setLatitude] = useState('');
    const [longitude, setLongitude] = useState('');

    useEffect(() => {
        if (locationPicked) {
            setLatitude(locationPicked.lat);
            setLongitude(locationPicked.lng);
            setLocation('Local Selecionado no Mapa');
        }
    }, [locationPicked]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({
            species,
            weight: parseFloat(weight),
            location,
            image,
            latitude: latitude ? parseFloat(latitude) : null,
            longitude: longitude ? parseFloat(longitude) : null
        });
        // Reset form
        setSpecies('');
        setWeight('');
        setLocation('');
        setImage('');
        setLatitude('');
        setLongitude('');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label className="block text-sm font-semibold text-ocean-700 mb-1">Espécie</label>
                <input
                    required
                    className="w-full px-4 py-2 border border-ocean-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none transition-all placeholder:text-ocean-300"
                    placeholder="Ex: Tucunaré"
                    value={species}
                    onChange={e => setSpecies(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-2 gap-5">
                <div>
                    <label className="block text-sm font-semibold text-ocean-700 mb-1">Peso (kg)</label>
                    <input
                        type="number"
                        step="0.1"
                        required
                        className="w-full px-4 py-2 border border-ocean-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none transition-all placeholder:text-ocean-300"
                        placeholder="0.0"
                        value={weight}
                        onChange={e => setWeight(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-ocean-700 mb-1">Local</label>
                    <input
                        required
                        className="w-full px-4 py-2 border border-ocean-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none transition-all placeholder:text-ocean-300"
                        placeholder="Rio/Lago"
                        value={location}
                        onChange={e => setLocation(e.target.value)}
                    />
                </div>
            </div>

            {/* Hidden or Read-only Coords */}
            <div className="grid grid-cols-2 gap-5">
                <div>
                    <label className="block text-xs font-medium text-ocean-500 mb-1">Latitude</label>
                    <input
                        readOnly
                        className="w-full px-4 py-2 bg-gray-50 border border-ocean-100 rounded-lg text-xs text-gray-500"
                        value={latitude}
                        placeholder="-"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-ocean-500 mb-1">Longitude</label>
                    <input
                        readOnly
                        className="w-full px-4 py-2 bg-gray-50 border border-ocean-100 rounded-lg text-xs text-gray-500"
                        value={longitude}
                        placeholder="-"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-semibold text-ocean-700 mb-1">URL da Foto</label>
                <input
                    type="url"
                    className="w-full px-4 py-2 border border-ocean-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none transition-all placeholder:text-ocean-300"
                    placeholder="https://..."
                    value={image}
                    onChange={e => setImage(e.target.value)}
                />
                <p className="text-xs text-ocean-400 mt-1">Cole um link de imagem (opcional)</p>
            </div>

            <div className="pt-4">
                <button
                    type="submit"
                    className="w-full bg-ocean-600 hover:bg-ocean-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-ocean-500/30"
                >
                    Salvar Captura
                </button>
            </div>
        </form>
    );
}
