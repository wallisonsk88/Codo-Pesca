import { useState } from 'react';
import { AlertTriangle, MapPin, X, Upload } from 'lucide-react';

export default function DangerousSpotForm({ location, onSubmit, onCancel, initialData = null }) {
    const [name, setName] = useState(initialData?.name || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [image, setImage] = useState(initialData?.image || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            name,
            description,
            image,
            latitude: location.lat,
            longitude: location.lng
        });
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden flex flex-col max-h-[90vh]">

                {/* Header - Red for Danger */}
                <div className="bg-red-600 p-4 flex justify-between items-center text-white shrink-0">
                    <h3 className="font-bold flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-yellow-300" />
                        Novo Local Perigoso
                    </h3>
                    <button onClick={onCancel} className="hover:bg-white/20 p-1 rounded-full"><X className="w-5 h-5" /></button>
                </div>

                <div className="p-6 overflow-y-auto">
                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Location Preview */}
                        <div className="bg-red-50 p-3 rounded-xl flex items-center gap-3 text-red-700 text-sm font-medium border border-red-100">
                            <MapPin className="w-4 h-4 text-red-500" />
                            <span>
                                Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
                            </span>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Local</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-xl border-gray-200 focus:border-red-500 focus:ring-red-500"
                                placeholder="Ex: Buraco Fundo, Correnteza Forte..."
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Descrição do Perigo</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full rounded-xl border-gray-200 focus:border-red-500 focus:ring-red-500 h-24"
                                placeholder="Explique por que este local é perigoso..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">URL da Imagem (Opcional)</label>
                            <div className="flex gap-2">
                                <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-gray-300 bg-gray-50 text-gray-500">
                                    <Upload className="h-4 w-4" />
                                </span>
                                <input
                                    type="url"
                                    value={image}
                                    onChange={(e) => setImage(e.target.value)}
                                    className="block w-full flex-1 rounded-none rounded-r-xl border-gray-300 focus:border-red-500 focus:ring-red-500 sm:text-sm"
                                    placeholder="https://..."
                                />
                            </div>
                        </div>

                        <div className="pt-4 flex gap-3">
                            <button
                                type="button"
                                onClick={onCancel}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 font-medium transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 font-bold shadow-lg shadow-red-200 transition-all transform hover:scale-[1.02]"
                            >
                                {initialData ? 'Salvar Edição' : 'Salvar Alerta'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
