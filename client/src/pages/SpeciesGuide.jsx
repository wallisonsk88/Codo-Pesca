import { useState, useEffect } from 'react';
import { ArrowLeft, BookOpen, MapPin, Anchor } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SpeciesGuide() {
    const [species, setSpecies] = useState([]);
    const [selectedFish, setSelectedFish] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/species')
            .then(res => res.json())
            .then(data => {
                setSpecies(data);
                setLoading(false);
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="p-8">
            <div className="max-w-6xl mx-auto">

                {loading ? (
                    <div className="text-center py-20 text-ocean-400">Carregando guia...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {species.map(fish => (
                            <div
                                key={fish.id}
                                onClick={() => setSelectedFish(fish)}
                                className="bg-white rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group overflow-hidden border border-ocean-100"
                            >
                                <div className="h-56 overflow-hidden">
                                    <img
                                        src={fish.image}
                                        alt={fish.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="font-bold text-2xl text-ocean-900 mb-1">{fish.name}</h3>
                                    <p className="text-xs text-ocean-400 italic mb-4 font-serif">{fish.scientificName}</p>
                                    <p className="text-sm text-ocean-700 line-clamp-3 leading-relaxed">{fish.description}</p>
                                    <div className="mt-6 pt-4 border-t border-ocean-50 flex items-center text-ocean-600 text-sm font-bold group-hover:gap-3 transition-all">
                                        Ver detalhes <ArrowLeft className="w-4 h-4 rotate-180" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Modal Detalhes */}
                {selectedFish && (
                    <div className="fixed inset-0 bg-ocean-900/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm" onClick={() => setSelectedFish(null)}>
                        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in fade-in zoom-in duration-300" onClick={e => e.stopPropagation()}>
                            <div className="h-72 relative">
                                <img
                                    src={selectedFish.image}
                                    alt={selectedFish.name}
                                    className="w-full h-full object-cover"
                                />
                                <button
                                    onClick={() => setSelectedFish(null)}
                                    className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                                >
                                    <ArrowLeft className="w-6 h-6 rotate-180" />
                                </button>
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ocean-900/90 to-transparent p-8 pt-24 text-white">
                                    <h2 className="text-4xl font-bold mb-1 tracking-tight">{selectedFish.name}</h2>
                                    <p className="text-ocean-100 italic font-serif">{selectedFish.scientificName}</p>
                                </div>
                            </div>

                            <div className="p-8 space-y-8 max-h-[60vh] overflow-y-auto">
                                <div>
                                    <h3 className="text-lg font-bold text-ocean-900 mb-3 flex items-center gap-2">
                                        <BookOpen className="w-5 h-5 text-ocean-600" />
                                        Descrição
                                    </h3>
                                    <p className="text-ocean-700 leading-relaxed text-lg">{selectedFish.description}</p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="bg-ocean-50 p-6 rounded-2xl border border-ocean-100">
                                        <h3 className="text-sm font-bold text-ocean-800 mb-2 flex items-center gap-2 uppercase tracking-wider">
                                            <MapPin className="w-4 h-4" />
                                            Habitat
                                        </h3>
                                        <p className="text-sm text-ocean-600">{selectedFish.habitat}</p>
                                    </div>
                                    <div className="bg-teal-50 p-6 rounded-2xl border border-teal-100">
                                        <h3 className="text-sm font-bold text-teal-800 mb-2 flex items-center gap-2 uppercase tracking-wider">
                                            <Anchor className="w-4 h-4" />
                                            Dicas de Pesca
                                        </h3>
                                        <p className="text-sm text-teal-700">{selectedFish.tips}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
