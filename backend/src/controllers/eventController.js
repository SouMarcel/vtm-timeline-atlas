const Event = require('../models/Event');

/**
 * GET /api/events
 * Retorna eventos filtrados por ano, bbox, clãs e tags em formato GeoJSON
 */
exports.getAllEvents = async (req, res) => {
  try {
    const { year, bbox, clans, tags } = req.query;
    
    // Construir query dinâmica
    let query = {};
    
    // Filtro por ano (date_start <= year <= date_end)
    if (year) {
      const yearNum = parseInt(year);
      query.$and = [
        { date_start: { $lte: yearNum } },
        { 
          $or: [
            { date_end: { $gte: yearNum } },
            { date_end: null } // Eventos sem data final são considerados ativos
          ]
        }
      ];
    }
    
    // Filtro geoespacial por bounding box
    if (bbox) {
      const coords = bbox.split(',').map(parseFloat);
      if (coords.length === 4) {
        const [minLng, minLat, maxLng, maxLat] = coords;
        query.location = {
          $geoWithin: {
            $box: [
              [minLng, minLat], // canto inferior esquerdo
              [maxLng, maxLat]  // canto superior direito
            ]
          }
        };
      }
    }
    
    // Filtro por clãs (array)
    if (clans) {
      const clanArray = clans.split(',').map(c => c.trim());
      query.clans = { $in: clanArray };
    }
    
    // Filtro por tags (array)
    if (tags) {
      const tagArray = tags.split(',').map(t => t.trim());
      query.tags = { $in: tagArray };
    }
    
    // Buscar eventos
    const events = await Event.find(query).sort({ date_start: 1 });
    
    // Converter para GeoJSON FeatureCollection
    const featureCollection = {
      type: 'FeatureCollection',
      features: events.map(event => event.toGeoJSON())
    };
    
    res.json(featureCollection);
  } catch (error) {
    console.error('Erro ao buscar eventos:', error);
    res.status(500).json({ 
      error: 'Erro ao buscar eventos',
      message: error.message 
    });
  }
};

/**
 * GET /api/events/:id
 * Retorna um evento específico por ID
 */
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Evento não encontrado' });
    }
    
    res.json(event.toGeoJSON());
  } catch (error) {
    console.error('Erro ao buscar evento:', error);
    res.status(500).json({ 
      error: 'Erro ao buscar evento',
      message: error.message 
    });
  }
};

/**
 * POST /api/events
 * Cria um novo evento
 */
exports.createEvent = async (req, res) => {
  try {
    const eventData = req.body;
    
    // Validação básica
    if (!eventData.title || !eventData.location || !eventData.date_start) {
      return res.status(400).json({ 
        error: 'Campos obrigatórios: title, location, date_start' 
      });
    }
    
    // Criar evento
    const event = new Event(eventData);
    await event.save();
    
    res.status(201).json(event.toGeoJSON());
  } catch (error) {
    console.error('Erro ao criar evento:', error);
    res.status(500).json({ 
      error: 'Erro ao criar evento',
      message: error.message 
    });
  }
};

/**
 * PUT /api/events/:id
 * Atualiza um evento existente
 */
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!event) {
      return res.status(404).json({ error: 'Evento não encontrado' });
    }
    
    res.json(event.toGeoJSON());
  } catch (error) {
    console.error('Erro ao atualizar evento:', error);
    res.status(500).json({ 
      error: 'Erro ao atualizar evento',
      message: error.message 
    });
  }
};

/**
 * DELETE /api/events/:id
 * Remove um evento
 */
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Evento não encontrado' });
    }
    
    res.json({ 
      message: 'Evento removido com sucesso',
      id: req.params.id 
    });
  } catch (error) {
    console.error('Erro ao remover evento:', error);
    res.status(500).json({ 
      error: 'Erro ao remover evento',
      message: error.message 
    });
  }
};