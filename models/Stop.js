const mongoose = require('mongoose');

const stopSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  routes: [{ type: String }]
});

module.exports = mongoose.model('Stop', stopSchema);