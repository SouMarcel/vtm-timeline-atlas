const mongoose = require('mongoose');

const ReferenceSchema = new mongoose.Schema({
  book: { type: String, required: true },
  year: String,
  page: String,
  canonical: { type: Boolean, default: true }
}, { _id: false });

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date_start: { type: Date, required: true },
  date_end: { type: Date, required: true },
  geometry: {
    type: { type: String, enum: ['Point'], required: true },
    coordinates: { type: [Number], required: true } // [longitude, latitude]
  },
  is_canonical: { type: Boolean, default: true },
  clans: [String],
  tags: [String],
  references: [ReferenceSchema],
  summary: { type: String, required: true },
  createdBy: { type: String, default: 'admin' },
  createdAt: { type: Date, default: Date.now }
});

// Índice geoespacial para queries por localização
EventSchema.index({ geometry: '2dsphere' });

// Índice para queries por data
EventSchema.index({ date_start: 1, date_end: 1 });

// Método para converter para GeoJSON Feature
EventSchema.methods.toGeoJSON = function() {
  return {
    type: 'Feature',
    geometry: this.geometry,
    properties: {
      id: this._id,
      title: this.title,
      date_start: this.date_start,
      date_end: this.date_end,
      is_canonical: this.is_canonical,
      clans: this.clans,
      tags: this.tags,
      references: this.references,
      summary: this.summary,
      createdBy: this.createdBy,
      createdAt: this.createdAt
    }
  };
};

module.exports = mongoose.model('Event', EventSchema);