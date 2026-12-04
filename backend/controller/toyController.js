const Toy = require("../models/Toy");

async function getToys(req, res, next) {
  try {
    const toys = await Toy.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: toys.length,
      data: toys
    });
  } catch (error) {
    next(error);
  }
}

async function getToy(req, res, next) {
  try {
    const toy = await Toy.findById(req.params.id);
    if (!toy) {
      return res.status(404).json({ success: false, message: "Toy not found." });
    }
    res.json({ success: true, data: toy });
  } catch (error) {
    next(error);
  }
}

async function createToy(req, res, next) {
  try {
    const toy = await Toy.create(req.body);
    res.status(201).json({
      success: true,
      message: "Toy created successfully.",
      data: toy
    });
  } catch (error) {
    next(error);
  }
}

async function updateToy(req, res, next) {
  try {
    const toy = await Toy.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!toy) {
      return res.status(404).json({ success: false, message: "Toy not found." });
    }
    res.json({ success: true, message: "Toy updated successfully.", data: toy });
  } catch (error) {
    next(error);
  }
}

async function deleteToy(req, res, next) {
  try {
    const toy = await Toy.findByIdAndDelete(req.params.id);
    if (!toy) {
      return res.status(404).json({ success: false, message: "Toy not found." });
    }
    res.json({ success: true, message: "Toy deleted successfully." });
  } catch (error) {
    next(error);
  }
}

module.exports = { getToys, getToy, createToy, updateToy, deleteToy };
