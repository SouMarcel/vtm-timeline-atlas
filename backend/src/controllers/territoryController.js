const Territory = require('../models/Territory');

/**
 * GET /api/territories
 * Retorna territórios filtrados por ano, bbox e clã em formato GeoJSON
 */
exports.getAllTerritories = async (req, res) => {
  try {
    const { year, bbox, clan } = req.query;
    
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
            { date_end: null }
          ]
        }
      ];
    }
    
    // Filtro geoespacial por bounding box
    if (bbox) {
      const coords = bbox.split(',').map(parseFloat);
      if (coords.length === 4) {
        const [minLng, minLat, maxLng, maxLat] = coords;
        query.geometry = {
          $geoIntersects: {
            $geometry: {
              type: 'Polygon',
              coordinates: [[
                [minLng, minLat],
                [maxLng, minLat],
                [maxLng, maxLat],
                [minLng, maxLat],
                [minLng, minLat]
              ]]
            }
          }
        };
      }
    }
    
    // Filtro por clã
    if (clan) {
      query.clan = clan.trim();
    }
    
    // Buscar territórios
    const territories = await Territory.find(query).sort({ date_start: 1 });
    
    // Converter para GeoJSON FeatureCollection
    const featureCollection = {
      type: 'FeatureCollection',
      features: territories.map(territory => territory.toGeoJSON())
    };
    
    res.json(featureCollection);
  } catch (error) {
    console.error('Erro ao buscar territórios:', error);
    res.status(500).json({ 
      error: 'Erro ao buscar territórios',
      message: error.message 
    });
  }
};

/**
 * GET /api/territories/:id
 * Retorna um território específico por ID
 */
exports.getTerritoryById = async (req, res) => {
  try {
    const territory = await Territory.findById(req.params.id);
    
    if (!territory) {
      return res.status(404).json({ error: 'Território não encontrado' });
    }
    
    res.json(territory.toGeoJSON());
  } catch (error) {
    console.error('Erro ao buscar território:', error);
    res.status(500).json({ 
      error: 'Erro ao buscar território',
      message: error.message 
    });
  }
};

/**
 * POST /api/territories
 * Cria um novo território
 */
exports.createTerritory = async (req, res) => {
  try {
    const territoryData = req.body;
    
    // Validação básica
    if (!territoryData.name || !territoryData.geometry || !territoryData.clan || !territoryData.date_start) {
      return res.status(400).json({ 
        error: 'Campos obrigatórios: name, geometry, clan, date_start' 
      });
    }
    
    // Criar território
    const territory = new Territory(territoryData);
    await territory.save();
    
    res.status(201).json(territory.toGeoJSON());
  } catch (error) {
    console.error('Erro ao criar território:', error);
    res.status(500).json({ 
      error: 'Erro ao criar território',
      message: error.message 
    });
  }
};

/**
 * PUT /api/territories/:id
 * Atualiza um território existente
 */
exports.updateTerritory = async (req, res) => {
  try {
    const territory = await Territory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!territory) {
      return res.status(404).json({ error: 'Território não encontrado' });
    }
    
    res.json(territory.toGeoJSON());
  } catch (error) {
    console.error('Erro ao atualizar território:', error);
    res.status(500).json({ 
      error: 'Erro ao atualizar território',
      message: error.message 
    });
  }
};

/**
 * DELETE /api/territories/:id
 * Remove um território
 */
exports.deleteTerritory = async (req, res) => {
  try {
    const territory = await Territory.findByIdAndDelete(req.params.id);
    
    if (!territory) {
      return res.status(404).json({ error: 'Território não encontrado' });
    }
    
    res.json({ 
      message: 'Território removido com sucesso',
      id: req.params.id 
    });
  } catch (error) {
    console.error('Erro ao remover território:', error);
    res.status(500).json({ 
      error: 'Erro ao remover território',
      message: error.message 
    });
  }
};