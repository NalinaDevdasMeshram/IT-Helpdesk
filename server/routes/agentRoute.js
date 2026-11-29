import express from "express";
const router = express.Router();
import { protect } from "../middleware/auth.js";

router.post("/agent", protect, { allow }, "createAgent");

export default router;
