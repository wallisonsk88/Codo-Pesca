import { useState, useEffect } from 'react';
import { Trophy, Medal, Scale, Calendar, MapPin } from 'lucide-react';

export default function Ranking() {
    const [rankings, setRankings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/rankings/heaviest')
            .then(res => res.json())
            .then(data => {
                setRankings(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching rankings:', err);
                setLoading(false);
            });
    }, []);

    const getRankIcon = (rank) => {
        if (rank === 1) return <Trophy className="w-8 h-8 text-yellow-500 drop-shadow-md animate-bounce" />;
        if (rank === 2) return <Medal className="w-8 h-8 text-gray-400 drop-shadow-md" />;
        if (rank === 3) return <Medal className="w-8 h-8 text-orange-400 drop-shadow-md" />;
        return <span className="font-bold text-ocean-300">#{rank}</span>;
    };

    const getRowStyle = (rank) => {
        if (rank === 1) return "bg-gradient-to-r from-yellow-50 to-white border-l-4 border-yellow-400";
        if (rank === 2) return "bg-gradient-to-r from-gray-50 to-white border-l-4 border-gray-300";
        if (rank === 3) return "bg-gradient-to-r from-orange-50 to-white border-l-4 border-orange-300";
        return "bg-white hover:bg-ocean-50";
    };

    return (
        <div className="min-h-screen bg-sand-50/50 p-6 md:ml-64">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-8 text-center md:text-left">
                    <h1 className="text-4xl font-black text-ocean-900 flex items-center justify-center md:justify-start gap-4 mb-2">
                        <Trophy className="w-12 h-12 text-teal-500" />
                        Ranking de Pescadores
                    </h1>
                    <p className="text-ocean-500 text-lg">
                        Os maiores recordes da temporada. Quem pescou o mais pesado?
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">
                        {rankings.length === 0 ? (
                            <div className="bg-white p-12 rounded-3xl shadow-sm text-center text-ocean-400">
                                <p>Nenhum registro encontrado ainda. Seja o primeiro!</p>
                            </div>
                        ) : (
                            rankings.map((rank) => (
                                <div
                                    key={rank.user.id}
                                    className={`relative p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1 ${getRowStyle(rank.rank)}`}
                                >
                                    <div className="flex flex-col md:flex-row items-center gap-6">

                                        {/* Rank Badge */}
                                        <div className="flex-shrink-0 w-16 flex justify-center">
                                            {getRankIcon(rank.rank)}
                                        </div>

                                        {/* User Info */}
                                        <div className="flex items-center gap-4 flex-1 w-full md:w-auto">
                                            <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-sm">
                                                <img
                                                    src={rank.user.avatar || 'https://via.placeholder.com/150'}
                                                    alt={rank.user.username}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div>
                                                <h2 className="font-bold text-xl text-ocean-900">{rank.user.username}</h2>
                                                <div className="flex items-center gap-2 text-sm text-teal-600 font-medium">
                                                    <Scale className="w-4 h-4" />
                                                    {rank.species}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Highlighted Weight */}
                                        <div className="text-center md:text-right px-6 py-3 bg-white/50 rounded-xl border border-gray-100">
                                            <p className="text-xs text-ocean-400 uppercase font-bold tracking-wider">Peso Recorde</p>
                                            <p className="text-3xl font-black text-ocean-800">{rank.weight} <span className="text-sm font-medium text-ocean-400">kg</span></p>
                                        </div>

                                        {/* Details */}
                                        <div className="hidden md:block text-right text-sm text-ocean-400 space-y-1 min-w-[150px]">
                                            <div className="flex items-center justify-end gap-2">
                                                <Calendar className="w-3 h-3" />
                                                {new Date(rank.date).toLocaleDateString()}
                                            </div>
                                            <div className="flex items-center justify-end gap-2">
                                                <MapPin className="w-3 h-3" />
                                                {rank.location}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
