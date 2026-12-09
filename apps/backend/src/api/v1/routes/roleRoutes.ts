import { Router } from "express";
import { roleSchema } from "../validations/roleSchema";
import * as roleController from "../controllers/roleController";
import { validateRequest } from "../middleware/validate";
import { requireUser } from "../middleware/require";
import { requireAdmin } from "../middleware/requireAdmin";

const router = Router();

// GET /api/v1/roles
router.get("/", roleController.getRoles);

// POST /api/v1/roles
router.post("/", requireUser, requireAdmin, validateRequest(roleSchema), roleController.createRoleEntry);

export default router;