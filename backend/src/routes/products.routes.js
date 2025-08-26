import express from "express";
import * as productControllers from "../controllers/products.controller.js";
import { authRequired, adminOnly } from "../middleware/auth.js";
import {
  createPrebuilt,
  updatePrebuilt,
  getPrebuilts,
  getPrebuiltById,
} from "../controllers/prebuilt.controller.js";

const router = express.Router();

// Public routes - get products
router.get("/combs", productControllers.getCombs);
router.get("/combs/:id", productControllers.getCombById);
router.get("/connectors", productControllers.getConnectors);
router.get("/connectors/:id", productControllers.getConnectorById);
router.get("/cables", productControllers.getCables);
router.get("/cables/id/:id", productControllers.getCableById);
router.get("/products", productControllers.getProducts);
router.get("/products/:id", productControllers.getProductById);
router.get("/combs/slug/:slug", productControllers.getCombBySlug);
router.get("/connectors/slug/:slug", productControllers.getConnectorBySlug);
router.get("/cables/slug/:slug", productControllers.getCableBySlug);
router.get("/products/slug/:slug", productControllers.getProductBySlug);

// Admin routes - CRUD operations
router.post("/combs", authRequired, adminOnly, productControllers.createComb);
router.put(
  "/combs/:id",
  authRequired,
  adminOnly,
  productControllers.updateComb
);
router.delete(
  "/combs/:id",
  authRequired,
  adminOnly,
  productControllers.deleteComb
);

router.post(
  "/connectors",
  authRequired,
  adminOnly,
  productControllers.createConnector
);
router.put(
  "/connectors/:id",
  authRequired,
  adminOnly,
  productControllers.updateConnector
);
router.delete(
  "/connectors/:id",
  authRequired,
  adminOnly,
  productControllers.deleteConnector
);

router.post("/cables", authRequired, adminOnly, productControllers.createCable);
router.put(
  "/cables/:id",
  authRequired,
  adminOnly,
  productControllers.updateCable
);
router.delete(
  "/cables/:id",
  authRequired,
  adminOnly,
  productControllers.deleteCable
);

router.post(
  "/products",
  authRequired,
  adminOnly,
  productControllers.createProduct
);
router.put(
  "/products/:id",
  authRequired,
  adminOnly,
  productControllers.updateProduct
);
router.delete(
  "/products/:id",
  authRequired,
  adminOnly,
  productControllers.deleteProduct
);

router.post("/prebuilts", authRequired, adminOnly, createPrebuilt);
router.put("/prebuilts/:id", authRequired, adminOnly, updatePrebuilt);
router.get("/prebuilts", authRequired, adminOnly, getPrebuilts);
router.get("/prebuilts/:id", authRequired, adminOnly, getPrebuiltById);

export default router;
