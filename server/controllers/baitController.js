const Bait = require('../models/Bait');
const { Op } = require('sequelize');

// Obter todas as iscas (com filtro opcional por tipo)
const getBaits = async (req, res) => {
    try {
        const { type } = req.query;
        let where = {};

        if (type && type !== 'Todas') {
            where.type = type; // Case insensitive in SQLite by default usually, or exact match
        }

        const baits = await Bait.findAll({ where });
        res.status(200).json(baits);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao buscar iscas.' });
    }
};

// Obter isca por ID
const getBaitById = async (req, res) => {
    try {
        const bait = await Bait.findByPk(req.params.id);
        if (!bait) {
            return res.status(404).json({ message: "Isca não encontrada" });
        }
        res.json(bait);
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar isca" });
    }
};

// Criar nova isca
const createBait = async (req, res) => {
    try {
        const { name, type, description, targetSpecies, recipe, image } = req.body;

        if (!name || !type) {
            return res.status(400).json({ message: "Nome e Tipo são obrigatórios" });
        }

        const newBait = await Bait.create({
            name,
            type,
            description,
            targetSpecies: targetSpecies, // Pass array directly (JSON)
            image: image || "https://images.unsplash.com/photo-1535591273668-578e31182c4f?q=80&w=2670&auto=format&fit=crop"
        });

        res.status(201).json(newBait);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao criar isca" });
    }
};

module.exports = {
    getBaits,
    getBaitById,
    createBait
};
