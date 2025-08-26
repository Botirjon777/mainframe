import { Router } from "express";
import {
  createOrder,
  myOrders,
  listOrders,
  getOrder,
  updateOrderStatus,
} from "../controllers/orders.controller.js";
import { authRequired, adminOnly } from "../middleware/auth.js";

const router = Router();

// user
router.post("/", authRequired, createOrder);
router.get("/mine", authRequired, myOrders);

// admin
router.get("/", authRequired, adminOnly, listOrders);
router.get("/:id", authRequired, adminOnly, getOrder);
router.put("/:id/status", authRequired, adminOnly, updateOrderStatus);

export default router;
