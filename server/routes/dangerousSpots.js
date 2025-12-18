const router = require('express').Router();
const DangerousSpot = require('../models/DangerousSpot');
const auth = require('../middleware/auth');

// Get all dangerous spots
router.get('/', async (req, res) => {
    try {
        const spots = await DangerousSpot.findAll();
        res.json(spots);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create a new dangerous spot
// Create a new dangerous spot
router.post('/', auth, async (req, res) => {
    try {
        const newSpot = await DangerousSpot.create({ ...req.body, userId: req.userId });
        res.status(201).json(newSpot);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ... (existing code)

// ... (existing code)

// Delete a dangerous spot
router.delete('/:id', auth, async (req, res) => {
    try {
        const spot = await DangerousSpot.findByPk(req.params.id);

        if (!spot) {
            return res.status(404).json({ error: 'Spot not found' });
        }

        if (spot.userId !== req.userId) {
            return res.status(403).json({ error: 'Sem permissão.' });
        }

        await spot.destroy();
        res.json({ message: 'Dangerous spot deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update a dangerous spot
router.put('/:id', auth, async (req, res) => {
    try {
        const spot = await DangerousSpot.findByPk(req.params.id);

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
