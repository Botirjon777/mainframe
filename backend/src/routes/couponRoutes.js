// routes/couponRoutes.js
import express from "express";
import {
  createCoupon,
  applyCoupon,
  getCoupons,
} from "../controllers/couponController.js";
import { authRequired, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.post("/apply", authRequired, applyCoupon);

// Admin routes
router.post("/", authRequired, adminOnly, createCoupon);
router.get("/", authRequired, adminOnly, getCoupons);

export default router;
