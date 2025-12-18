const Species = require('../models/Species');

exports.getAllSpecies = async (req, res) => {
    try {
        const species = await Species.findAll();
        res.status(200).json(species);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar espécies' });
    }
};

exports.getSpeciesById = async (req, res) => {
    const { id } = req.params;
    try {
        const fish = await Species.findByPk(id);

        if (!fish) {
            return res.status(404).json({ message: 'Espécie não encontrada' });
        }

        res.status(200).json(fish);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar espécie' });
    }
};
