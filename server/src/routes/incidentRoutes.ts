import express from "express";
import {
  createIncident,
  getIncidents,
  updateIncident,
  deleteIncident,
} from "../controllers/incidentController";

import {
  verifyToken,
  checkRole,
} from "../middleware/authMiddleware";

const router = express.Router();

/**
 * CREATE INCIDENT
 * Allowed: admin, analyst
 */
router.post(
  "/",
  verifyToken,
  checkRole(["admin", "analyst"]),
  createIncident
);

/**
 * GET ALL INCIDENTS
 * Allowed: all logged-in users
 */
router.get("/", verifyToken, getIncidents);

/**
 * UPDATE INCIDENT
 * Allowed: admin, analyst
 */
router.put(
  "/:id",
  verifyToken,
  checkRole(["admin", "analyst"]),
  updateIncident
);

/**
 * DELETE INCIDENT
 * Allowed: only admin
 */
router.delete(
  "/:id",
  verifyToken,
  checkRole(["admin"]),
  deleteIncident
);

export default router;