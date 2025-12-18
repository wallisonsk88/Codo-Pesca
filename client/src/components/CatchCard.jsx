import { MapPin, Calendar, Trash2 } from 'lucide-react';

export default function CatchCard({ data, onDelete }) {
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-ocean-100 group">
            <div className="h-48 overflow-hidden relative">
                <img
                    src={data.image}
                    alt={data.species}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={() => onDelete(data.id)}
                        className="bg-white/90 p-2 rounded-full text-coral-500 hover:text-red-700 hover:bg-white shadow-sm"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
            <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-lg text-ocean-900">{data.species}</h3>
                    <span className="bg-ocean-50 text-ocean-700 text-xs font-bold px-3 py-1 rounded-full border border-ocean-100">
                        {data.weight} kg
                    </span>
                </div>

                <div className="flex items-center gap-2 text-ocean-600 text-sm mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{data.location}</span>
                </div>
                <div className="flex items-center gap-2 text-ocean-400 text-xs">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(data.date).toLocaleDateString()}</span>
                </div>
            </div>
        </div>
    );
}
