import express from "express";
import { protect, allow } from "../middleware/auth.js";
import { createAgent, loginAgent } from "../controllers/agentController.js";

const router = express.Router();

// Only Admin can register an Agent
router.post("/agent_register", protect, allow("admin"), createAgent);

// login as a admin
router.post("/agent_login", protect, allow("admin"), loginAgent);

export default router;
