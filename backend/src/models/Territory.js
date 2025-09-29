const mongoose = require('mongoose');

const TerritorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  clan: { type: String, required: true },
  date_start: { type: Date, required: true },
  date_end: { type: Date, required: true },
  geometry: {
    type: { type: String, enum: ['Polygon', 'MultiPolygon'], required: true },
    coordinates: { type: [], required: true }
  },
  description: String,
  is_canonical: { type: Boolean, default: true },
  createdBy: { type: String, default: 'admin' },
  createdAt: { type: Date, default: Date.now }
});

TerritorySchema.index({ geometry: '2dsphere' });
TerritorySchema.index({ date_start: 1, date_end: 1 });

TerritorySchema.methods.toGeoJSON = function() {
  return {
    type: 'Feature',
    geometry: this.geometry,
    properties: {
      id: this._id,
      name: this.name,
      clan: this.clan,
      date_start: this.date_start,
      date_end: this.date_end,
      description: this.description,
      is_canonical: this.is_canonical,
      createdBy: this.createdBy
    }
  };
};

module.exports = mongoose.model('Territory', TerritorySchema);