import { Router } from "express";
import {
  getColors,
  createColor,
  updateColor,
  deleteColor,
} from "../controllers/colors.controller.js";
import { authRequired, adminOnly } from "../middleware/auth.js";

const router = Router();

// Public routes
router.get("/", getColors);

// Admin routes
router.post("/", authRequired, adminOnly, createColor);
router.put("/:id", authRequired, adminOnly, updateColor);
router.delete("/:id", authRequired, adminOnly, deleteColor);

export default router;