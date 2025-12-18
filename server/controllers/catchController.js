const Catch = require('../models/Catch');

exports.getCatches = async (req, res) => {
    try {
        const catches = await Catch.findAll({
            order: [['date', 'DESC']]
        });
        res.status(200).json(catches);
    } catch (error) {
        console.error('Error fetching catches:', error);
        res.status(500).json({ message: 'Error fetching catches' });
    }
};

exports.createCatch = async (req, res) => {
    try {
        const { species, weight, location, image, userId, latitude, longitude } = req.body;

        const newCatch = await Catch.create({
            userId: userId || 1,
            species,
            weight,
            location,
            image: image || 'https://images.unsplash.com/photo-1544551763-46a8723ba3f9?q=80&w=200&auto=format&fit=crop',
            latitude,
            longitude
        });

        res.status(201).json(newCatch);
    } catch (error) {
        console.error('Error creating catch:', error);
        res.status(500).json({ message: 'Error creating catch' });
    }
};

exports.deleteCatch = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Catch.destroy({ where: { id } });

        if (result === 0) {
            return res.status(404).json({ message: 'Captura não encontrada' });
        }

        res.status(200).json({ message: 'Captura excluída com sucesso' });
    } catch (error) {
        console.error('Error deleting catch:', error);
        res.status(500).json({ message: 'Erro ao excluir captura' });
    }
};
