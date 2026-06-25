
const mongoose = require('mongoose');

const AssetSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  price: Number,
  image: String,
}, { timestamps:true });

module.exports = mongoose.model('Asset', AssetSchema);
