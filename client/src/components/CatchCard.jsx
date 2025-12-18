import { MapPin, Calendar, UserPen, Utensils } from 'lucide-react';

export default function CatchCard({ data, onDelete, onViewDetails, currentUser }) {
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-ocean-100 group">
            <div className="h-48 overflow-hidden relative">
                <img
                    src={data.image}
                    alt={data.species}
                    onClick={() => onViewDetails && onViewDetails(data)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 cursor-pointer"
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {onDelete && currentUser && currentUser.id === data.userId && (
                        <button
                            onClick={() => onDelete(data.id)}
                            className="bg-white/90 p-2 rounded-full text-ocean-600 hover:text-ocean-900 hover:bg-white shadow-sm"
                        >
                            <UserPen className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>
            <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-lg text-ocean-900">{data.species}</h3>
                    <span className="bg-ocean-50 text-ocean-700 text-xs font-bold px-3 py-1 rounded-full border border-ocean-100">
                        {data.weight} kg
                    </span>
                </div>

                {data.bait && (
                    <div className="flex items-center gap-2 text-ocean-600 text-sm mb-1 font-medium bg-ocean-50 inline-block px-2 py-0.5 rounded-md">
                        <Utensils className="w-3 h-3" />
                        <span>{data.bait}</span>
                    </div>
                )}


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
