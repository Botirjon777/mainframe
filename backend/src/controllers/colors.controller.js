import { Color } from "../models/Color.js";

// Get all colors
export async function getColors(req, res, next) {
  try {
    const { category, active } = req.query;
    const query = {};
    
    if (category) query.category = category;
    if (active !== undefined) query.active = active === 'true';
    
    const colors = await Color.find(query).sort({ name: 1 });
    
    res.json({
      success: true,
      data: colors,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Create new color
export async function createColor(req, res, next) {
  try {
    const color = await Color.create(req.body);
    
    res.status(201).json({
      success: true,
      data: color,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Update color
export async function updateColor(req, res, next) {
  try {
    const color = await Color.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!color) {
      return res.status(404).json({ message: "Color not found" });
    }
    
    res.json({
      success: true,
      data: color,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Delete color
export async function deleteColor(req, res, next) {
  try {
    const color = await Color.findByIdAndDelete(req.params.id);
    
    if (!color) {
      return res.status(404).json({ message: "Color not found" });
    }
    
    res.json({
      success: true,
      message: "Color deleted successfully",
    });
  } catch (err) {
    next(err);
  }
}