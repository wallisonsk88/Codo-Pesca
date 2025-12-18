import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Fish, MapPin, Scale } from 'lucide-react';
import L from 'leaflet';

// Fix default icon issue in Leaflet + React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

function LocationMarker({ onLocationSelect }) {
    const map = useMap();

    useEffect(() => {
        if (!map) return;

        const handleClick = (e) => {
            console.log("Map clicked (manual):", e.latlng);
            // Small delay to ensure UI handles state change smoothly
            setTimeout(() => {
                onLocationSelect(e.latlng);
            }, 50);
        };

        map.on('click', handleClick);
        map.getContainer().style.cursor = 'crosshair';

        return () => {
            map.off('click', handleClick);
            map.getContainer().style.cursor = '';
        };
    }, [map, onLocationSelect]);

    return null;
}

// Helper to determine color based on weight
const getMarkerColor = (weight) => {
    if (!weight) return '#4fd1c5'; // Default Teal
    if (weight < 2) return '#4fd1c5'; // < 2kg: Teal
    if (weight < 5) return '#ecc94b'; // 2-5kg: Yellow/Gold
    if (weight < 10) return '#ed8936'; // 5-10kg: Orange
    return '#e53e3e'; // > 10kg: Strong Red
};

// Custom Icon Generator
const createCustomIcon = (weight) => {
    const color = getMarkerColor(weight);
    return L.divIcon({
        className: 'custom-fish-marker',
        html: `
            <div style="
                background-color: ${color};
                width: 24px;
                height: 24px;
                border-radius: 50%;
                border: 2px solid white;
                box-shadow: 0 2px 5px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
            ">
                <div style="width: 8px; height: 8px; background-color: white; border-radius: 50%;"></div>
            </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });
};

export default function FishingMap({ catches, onLocationSelect, isSelecting = false, selectedLocation = null }) {
    // Center map on user's preferred location (Maranhão region)
    const center = [-4.45494, -43.8789];

    return (
        <div className="h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-ocean-100 relative z-0">
            <MapContainer
                center={center}
                zoom={12}
                scrollWheelZoom={true}
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {isSelecting && <LocationMarker onLocationSelect={onLocationSelect} />}

                {/* Render Saved Catches */}
                {!isSelecting && catches.map(cat => (
                    cat.latitude && cat.longitude && (
                        <Marker
                            key={cat.id}
                            position={[cat.latitude, cat.longitude]}
                            icon={createCustomIcon(cat.weight)}
                        >
                            <Popup>
                                <div className="min-w-[150px]">
                                    <h3
                                        className="font-bold flex items-center gap-2"
                                        style={{ color: getMarkerColor(cat.weight) }}
                                    >
                                        <Fish className="w-4 h-4" />
                                        {cat.species}
                                    </h3>
                                    <div className="w-full h-24 my-2 rounded-lg overflow-hidden">
                                        <img src={cat.image} alt={cat.species} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                        <Scale className="w-4 h-4" />
                                        <span>{cat.weight} kg</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                        <MapPin className="w-3 h-3" />
                                        {cat.location}
                                    </div>
                                </div>
                            </Popup>
                        </Marker>
                    )
                ))}

                {/* Render Temporary/Selected Location */}
                {selectedLocation && (
                    <Marker position={[selectedLocation.lat, selectedLocation.lng]} opacity={0.7}>
                        <Popup>
                            <span className="font-bold text-teal-600">Novo Local Selecionado! 🎯</span>
                        </Popup>
                    </Marker>
                )}

            </MapContainer>

            {isSelecting && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] bg-teal-600 text-white px-4 py-2 rounded-full shadow-xl font-bold animate-pulse pointer-events-none">
                    📍 Clique no mapa para marcar o local
                </div>
            )}
        </div>
    );
}
