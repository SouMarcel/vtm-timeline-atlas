const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const Event = require('../models/Event');
const Territory = require('../models/Territory');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('? Conectado ao MongoDB');
  } catch (error) {
    console.error('? Erro ao conectar:', error.message);
    process.exit(1);
  }
};

const seedEvents = async () => {
  try {
    // Limpar coleção existente
    await Event.deleteMany({});
    console.log('???  Eventos existentes removidos');

    // Ler arquivo GeoJSON
    const geojsonPath = path.join(__dirname, 'sample.geojson');
    const geojsonData = JSON.parse(fs.readFileSync(geojsonPath, 'utf8'));

    // Converter features para documentos Event
    const events = geojsonData.features.map(feature => ({
      title: feature.properties.title,
      date_start: new Date(feature.properties.date_start),
      date_end: new Date(feature.properties.date_end),
      geometry: feature.geometry,
      is_canonical: feature.properties.is_canonical,
      clans: feature.properties.clans,
      tags: feature.properties.tags,
      references: feature.properties.references,
      summary: feature.properties.summary,
      createdBy: feature.properties.createdBy || 'admin'
    }));

    // Inserir eventos
    const inserted = await Event.insertMany(events);
    console.log(`? ${inserted.length} eventos inseridos com sucesso`);

    // Listar eventos criados
    console.log('\n?? Eventos criados:');
    inserted.forEach((event, index) => {
      console.log(`  ${index + 1}. ${event.title} (${event.date_start.getFullYear()})`);
    });

  } catch (error) {
    console.error('? Erro ao fazer seed:', error.message);
  }
};

const run = async () => {
  await connectDB();
  await seedEvents();
  console.log('\n? Seed concluído!');
  process.exit(0);
};

run();