import express from "express";
import { protect, allow } from "../middleware/auth.js";
import {
  createAgent,
  loginAgent,
  getMyAssignedTickets,
} from "../controllers/agentController.js";

const router = express.Router();

// Only Admin can register an Agent
router.post("/agent_register", protect, allow("admin"), createAgent);

// login as a admin
router.post("/agent_login", loginAgent);

// Assigned Tickets
router.get("/my-tickets", protect, allow("agent"), getMyAssignedTickets);

export default router;
