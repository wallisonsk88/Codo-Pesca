const catches = [
    {
        id: 1,
        userId: 1, // Admin
        species: 'Tucunaré Azul',
        weight: 2.5, // kg
        location: 'Rio Grande',
        image: 'https://images.unsplash.com/photo-1544551763-46a8723ba3f9?auto=format&fit=crop&q=80&w=1000',
        date: new Date().toISOString(),
        latitude: -4.4550,
        longitude: -43.8800
    },
    {
        id: 2,
        userId: 1,
        species: 'Pacu',
        weight: 4.2,
        location: 'Pesqueiro Santa Clara',
        image: 'https://images.unsplash.com/photo-1516773319082-f5c76020c666?q=80&w=2670&auto=format&fit=crop',
        date: new Date(Date.now() - 86400000).toISOString(),
        latitude: -4.4600,
        longitude: -43.8700
    }
];

module.exports = catches;
