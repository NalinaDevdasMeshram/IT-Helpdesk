import express from "express";
import { protect, allow } from "../middleware/auth.js";
import {
  adminDashboard,
  agentDashboard,
  employeeDashboard,
  ticketPriorityReport,
  ticketCategoryReport,
} from "../controllers/reportController.js";

const router = express.Router();
router.get("/admin-dashboard", protect, allow("admin"), adminDashboard);
router.get("/agent-dashboard", protect, allow("agent"), agentDashboard);
router.get(
  "/employee-dashboard",
  protect,
  allow("employee"),
  employeeDashboard,
);
router.get("/priority-report", protect, allow("admin"), ticketPriorityReport);
router.get("/category-report", protect, allow("admin"), ticketCategoryReport);

export default router;
