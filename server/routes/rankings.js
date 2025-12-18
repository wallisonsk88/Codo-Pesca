const router = require('express').Router();
const Catch = require('../models/Catch');
const User = require('../models/User');

// Get heaviest catch ranking
router.get('/heaviest', async (req, res) => {
    try {
        // Fetch all catches with user data
        const catches = await Catch.findAll({
            include: [{
                model: User,
                attributes: ['id', 'username', 'avatar']
            }],
            order: [['weight', 'DESC'], ['date', 'ASC']]
        });

        // Deduplicate: Keep only the best (heaviest) catch per user
        // Since it's already sorted by weight DESC, the first occurrence for each user is their best.
        const uniqueRankings = [];
        const seenUsers = new Set();

        for (const c of catches) {
            if (!seenUsers.has(c.userId)) {
                seenUsers.add(c.userId);
                uniqueRankings.push({
                    rank: uniqueRankings.length + 1,
                    user: c.User,
                    species: c.species,
                    weight: c.weight,
                    date: c.date,
                    location: c.location,
                    image: c.image
                });
            }
        }

        res.json(uniqueRankings);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
