const express = require('express');
const router = express.Router();
const catchController = require('../controllers/catchController');
const auth = require('../middleware/auth');

router.get('/', catchController.getCatches); // Public read? Or private? User implies only registered can post, maybe read is open. Keeping read open for now.
router.post('/', auth, catchController.createCatch);
router.delete('/:id', auth, catchController.deleteCatch);
router.put('/:id', auth, catchController.updateCatch);

module.exports = router;
