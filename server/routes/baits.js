const express = require('express');
const router = express.Router();
const baitController = require('../controllers/baitController');

// Rota para listar todas as iscas
router.get('/', baitController.getBaits);

// Rota para obter detalhes de uma única isca
router.get('/:id', baitController.getBaitById);

// Rota para criar nova isca
router.post('/', baitController.createBait);

module.exports = router;
