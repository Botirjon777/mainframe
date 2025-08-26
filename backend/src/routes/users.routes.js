import { Router } from "express";
import { listUsers, getUser, updateUserRole } from "../controllers/users.controller.js";
import { authRequired, adminOnly } from "../middleware/auth.js";

const router = Router();

router.get("/", authRequired, adminOnly, listUsers);
router.get("/:id", authRequired, adminOnly, getUser);
router.put("/:id/role", authRequired, adminOnly, updateUserRole);

export default router;
