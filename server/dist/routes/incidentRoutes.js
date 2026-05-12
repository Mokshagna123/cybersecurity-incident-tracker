"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const incidentController_1 = require("../controllers/incidentController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
/**
 * CREATE INCIDENT
 * Allowed: admin, analyst
 */
router.post("/", authMiddleware_1.verifyToken, (0, authMiddleware_1.checkRole)(["admin", "analyst"]), incidentController_1.createIncident);
/**
 * GET ALL INCIDENTS
 * Allowed: all logged-in users
 */
router.get("/", authMiddleware_1.verifyToken, incidentController_1.getIncidents);
/**
 * UPDATE INCIDENT
 * Allowed: admin, analyst
 */
router.put("/:id", authMiddleware_1.verifyToken, (0, authMiddleware_1.checkRole)(["admin", "analyst"]), incidentController_1.updateIncident);
/**
 * DELETE INCIDENT
 * Allowed: only admin
 */
router.delete("/:id", authMiddleware_1.verifyToken, (0, authMiddleware_1.checkRole)(["admin"]), incidentController_1.deleteIncident);
exports.default = router;
