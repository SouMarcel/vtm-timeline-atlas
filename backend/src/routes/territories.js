const express = require('express');
const router = express.Router();
const territoryController = require('../controllers/territoryController');

/**
 * @route   GET /api/territories
 * @desc    Buscar todos os territórios com filtros opcionais
 * @query   year - Ano para filtrar (ex: 1650)
 * @query   bbox - Bounding box (minLng,minLat,maxLng,maxLat)
 * @query   clan - Clã específico (ex: Ventrue)
 * @access  Public
 */
router.get('/', territoryController.getAllTerritories);

/**
 * @route   GET /api/territories/:id
 * @desc    Buscar território específico por ID
 * @access  Public
 */
router.get('/:id', territoryController.getTerritoryById);

/**
 * @route   POST /api/territories
 * @desc    Criar novo território
 * @body    { name, geometry: { type: "Polygon", coordinates: [...] }, clan, date_start, date_end?, color?, description? }
 * @access  Public (em produção, adicionar autenticação)
 */
router.post('/', territoryController.createTerritory);

/**
 * @route   PUT /api/territories/:id
 * @desc    Atualizar território existente
 * @access  Public (em produção, adicionar autenticação)
 */
router.put('/:id', territoryController.updateTerritory);

/**
 * @route   DELETE /api/territories/:id
 * @desc    Remover território
 * @access  Public (em produção, adicionar autenticação)
 */
router.delete('/:id', territoryController.deleteTerritory);

module.exports = router;