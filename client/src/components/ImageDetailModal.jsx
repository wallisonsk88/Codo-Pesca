import { X, Calendar, MapPin, Scale, Fish, Camera } from 'lucide-react';

export default function ImageDetailModal({ data, onClose }) {
    if (!data) return null;

    // Determine if it's a catch (has species/weight) or scenic spot
    const isCatch = 'species' in data;
    const title = isCatch ? data.species : data.name;
    const image = data.image;
    const location = data.location; // Scenic spots might not have 'location' string filed exactly like catch, but let's check structure
    // Checking Dashboard.jsx usages, scenic spots have: name, description, image, latitude, longitude. 
    // Catches have: species, weight, location, date, image, latitude, longitude.

    // We should safely access properties
    const weight = data.weight;
    const date = data.date ? new Date(data.date).toLocaleDateString() : null;
    const description = data.description;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row animate-in zoom-in-95 duration-300">

                {/* Close Button Mobile - Absolute on top */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors md:hidden"
                >
                    <X className="w-6 h-6" />
                </button>

                {/* Left Side - Image */}
                <div className="w-full md:w-2/3 bg-black flex items-center justify-center relative group">
                    <img
                        src={image}
                        alt={title}
                        className="max-h-[50vh] md:max-h-full w-full object-contain"
                    />
                </div>

                {/* Right Side - Details */}
                <div className="w-full md:w-1/3 bg-white p-6 md:p-8 overflow-y-auto flex flex-col">
                    <div className="hidden md:flex justify-end mb-4">
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-3 ${isCatch ? 'bg-teal-50 text-teal-700' : 'bg-purple-50 text-purple-700'
                                }`}>
                                {isCatch ? <Fish className="w-3 h-3" /> : <Camera className="w-3 h-3" />}
                                {isCatch ? 'Captura' : 'Local Bonito'}
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 leading-tight">{title}</h2>
                        </div>

                        <div className="space-y-4">
                            {weight && (
                                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl">
                                    <div className="p-2 bg-white rounded-xl shadow-sm text-teal-500">
                                        <Scale className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Peso</p>
                                        <p className="text-lg font-bold text-gray-900">{weight} kg</p>
                                    </div>
                                </div>
                            )}

                            {location && (
                                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl">
                                    <div className="p-2 bg-white rounded-xl shadow-sm text-blue-500">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Localização</p>
                                        <p className="text-gray-900 font-medium">{location}</p>
                                    </div>
                                </div>
                            )}

                            {date && (
                                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl">
                                    <div className="p-2 bg-white rounded-xl shadow-sm text-orange-500">
                                        <Calendar className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Data</p>
                                        <p className="text-gray-900 font-medium">{date}</p>
                                    </div>
                                </div>
                            )}

                            {description && (
                                <div className="p-4 bg-purple-50 rounded-2xl">
                                    <p className="text-sm text-purple-900 italic">"{description}"</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
