const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

/**
 * @route   GET /api/events
 * @desc    Buscar todos os eventos com filtros opcionais
 * @query   year - Ano para filtrar (ex: 1650)
 * @query   bbox - Bounding box (minLng,minLat,maxLng,maxLat)
 * @query   clans - Lista de clãs separados por vírgula (ex: Ventrue,Toreador)
 * @query   tags - Lista de tags separadas por vírgula (ex: batalha,política)
 * @access  Public
 */
router.get('/', eventController.getAllEvents);

/**
 * @route   GET /api/events/:id
 * @desc    Buscar evento específico por ID
 * @access  Public
 */
router.get('/:id', eventController.getEventById);

/**
 * @route   POST /api/events
 * @desc    Criar novo evento
 * @body    { title, location: { type: "Point", coordinates: [lng, lat] }, date_start, date_end?, clans?, tags?, summary?, references? }
 * @access  Public (em produção, adicionar autenticação)
 */
router.post('/', eventController.createEvent);

/**
 * @route   PUT /api/events/:id
 * @desc    Atualizar evento existente
 * @access  Public (em produção, adicionar autenticação)
 */
router.put('/:id', eventController.updateEvent);

/**
 * @route   DELETE /api/events/:id
 * @desc    Remover evento
 * @access  Public (em produção, adicionar autenticação)
 */
router.delete('/:id', eventController.deleteEvent);

module.exports = router;