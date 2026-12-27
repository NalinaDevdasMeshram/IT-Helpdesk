import express from "express";
import { protect } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

import {
  addComment,
  createTicket,
  getMyTickets,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
} from "../controllers/ticketController.js";

const router = express.Router();

//Employee can create tickets
router.post("/", protect, authorizeRoles("employee"), createTicket);

//Employee can view their own tickets
router.get("/my-tickets", protect, authorizeRoles("employee"), getMyTickets);

//Agent and Admin can view all tickets
router.get("/", protect, authorizeRoles("agent", "admin"), getAllTickets);

//View ticket by ID
router.get("/:id", protect, getTicketById);

//Agent and Admin can update tickets
router.put("/:id", protect, authorizeRoles("agent", "admin"), updateTicket);

//Only Admin can delete tickets
router.delete("/:id", protect, authorizeRoles("admin"), deleteTicket);

//Authenticated users can add comments
router.post("/:id/comments", protect, addComment);

export default router;
