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
        const { species, weight, location, image, userId, latitude, longitude, bait } = req.body;

        const newCatch = await Catch.create({
            userId: req.userId || userId || 1, // Prefer token ID
            species,
            weight,
            location,
            image: image || 'https://images.unsplash.com/photo-1544551763-46a8723ba3f9?q=80&w=200&auto=format&fit=crop',
            bait,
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
        const catchItem = await Catch.findByPk(id);

        if (!catchItem) {
            return res.status(404).json({ message: 'Captura não encontrada' });
        }

        // Check ownership
        // req.userId is populated by auth middleware
        if (catchItem.userId !== req.userId) {
            return res.status(403).json({ message: 'Sem permissão para excluir esta captura.' });
        }

        await catchItem.destroy();

        res.status(200).json({ message: 'Captura excluída com sucesso' });
    } catch (error) {
        console.error('Error deleting catch:', error);
        res.status(500).json({ message: 'Erro ao excluir captura' });
    }
};

exports.updateCatch = async (req, res) => {
    try {
        const { id } = req.params;
        const { species, weight, location, image, bait } = req.body;
        const catchItem = await Catch.findByPk(id);

        if (!catchItem) {
            return res.status(404).json({ message: 'Captura não encontrada' });
        }

        if (catchItem.userId !== req.userId) {
            return res.status(403).json({ message: 'Sem permissão para editar esta captura.' });
        }

        catchItem.species = species || catchItem.species;
        catchItem.weight = weight || catchItem.weight;
        catchItem.location = location || catchItem.location;
        catchItem.image = image || catchItem.image;
        catchItem.bait = bait || catchItem.bait;

        await catchItem.save();

        res.status(200).json(catchItem);
    } catch (error) {
        console.error('Error updating catch:', error);
        res.status(500).json({ message: 'Erro ao atualizar captura' });
    }
};
