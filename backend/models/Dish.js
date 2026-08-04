// backend/models/Dish.js
const mongoose = require('mongoose');

const dishSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      default: 'Habesha'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Dish', dishSchema);
