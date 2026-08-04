// backend/routes/dishRoutes.js
const express = require('express');
const Dish = require('../models/Dish');

const router = express.Router();

// GET all dishes
router.get('/', async (req, res) => {
  try {
    const dishes = await Dish.find().sort({ createdAt: -1 });
    res.json(dishes);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET single dish
router.get('/:id', async (req, res) => {
  try {
    const dish = await Dish.findById(req.params.id);
    if (!dish) return res.status(404).json({ message: 'Dish not found' });
    res.json(dish);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST create dish
router.post('/', async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const dish = await Dish.create({ name, description, price, category });
    res.status(201).json(dish);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data' });
  }
});

// PUT update dish
router.put('/:id', async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const dish = await Dish.findByIdAndUpdate(
      req.params.id,
      { name, description, price, category },
      { new: true }
    );
    if (!dish) return res.status(404).json({ message: 'Dish not found' });
    res.json(dish);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data' });
  }
});

// DELETE dish
router.delete('/:id', async (req, res) => {
  try {
    const dish = await Dish.findByIdAndDelete(req.params.id);
    if (!dish) return res.status(404).json({ message: 'Dish not found' });
    res.json({ message: 'Dish deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
