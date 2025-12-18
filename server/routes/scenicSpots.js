const router = require('express').Router();
const ScenicSpot = require('../models/ScenicSpot');
const auth = require('../middleware/auth');

// Get all spots
router.get('/', async (req, res) => {
    try {
        const spots = await ScenicSpot.findAll();
        res.json(spots);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create a new spot
// Create a new spot
router.post('/', auth, async (req, res) => {
    try {
        const newSpot = await ScenicSpot.create({ ...req.body, userId: req.userId });
        res.status(201).json(newSpot);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ... (existing code)

// ... (existing code)

// Delete a spot
router.delete('/:id', auth, async (req, res) => {
    try {
        const spot = await ScenicSpot.findByPk(req.params.id);

        if (!spot) {
            return res.status(404).json({ error: 'Spot not found' });
        }

        if (spot.userId !== req.userId) {
            return res.status(403).json({ error: 'Sem permissão.' });
        }

        await spot.destroy();
        res.json({ message: 'Spot deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update a spot
router.put('/:id', auth, async (req, res) => {
    try {
        const spot = await ScenicSpot.findByPk(req.params.id);

        if (!spot) {
            return res.status(404).json({ error: 'Spot not found' });
        }

        if (spot.userId !== req.userId) {
            return res.status(403).json({ error: 'Sem permissão.' });
        }

        await spot.update(req.body);
        res.json(spot);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
