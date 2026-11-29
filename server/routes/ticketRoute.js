import express from "express";
import { protect } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
const router = express.Router();
import addComment, {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
} from "../controllers/ticketController.js";

// employee, agent, and admin can create a tickets
router.post("/tickets", protect, createTicket);

// agent and admin can view All tickets
router.get(
  "/tickets",
  protect,
  authorizeRoles("agent", "admin"),
  getAllTickets,
);
// Authenticated users can view tickets
// Ownership must be checked inside the controller
router.get("/tickets/:id", protect, getTicketById);

// Agent and Admin can update tickets
router.put(
  "/tickets/:id",
  protect,
  authorizeRoles("agent", "admin"),
  updateTicket,
);

//only admin can delete the ticket
router.delete("/tickets/:id", protect, authorizeRoles("admin"), deleteTicket);

//Authenticated users can add comments
router.post("/tickets/:id/comments", protect, addComment);

export default router;
