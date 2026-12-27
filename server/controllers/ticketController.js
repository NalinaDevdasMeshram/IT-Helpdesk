import Ticketmodel from "../models/Ticket.js";
import User from "../models/User.js";

// Create Ticket
export const createTicket = async (req, res) => {
  try {
    const { subject, description, category, priority } = req.body;

    if (!subject?.trim() || !description?.trim() || !category || !priority) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const ticket = await Ticketmodel.create({
      subject: subject.trim(),
      description: description.trim(),
      category,
      priority,
      status: "PENDING",
      requester: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      ticket,
    });
  } catch (error) {
    console.error("Create ticket error:", error.message);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create ticket",
    });
  }
};

// Get tickets created by logged-in employee
export const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticketmodel.find({
      requester: req.user._id,
    })
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    console.error("Get my tickets error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch your tickets",
    });
  }
};

// Get All Tickets (Admin and Agent)
export const getAllTickets = async (req, res) => {
  try {
    const tickets = await Ticketmodel.find()
      .populate("requester", "name email")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    console.error("Get all tickets error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch tickets",
    });
  }
};

// Get Ticket By ID
export const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;

    const ticket = await Ticketmodel.findById(id)
      .populate("requester", "name email")
      .populate("assignedTo", "name email");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    const userId = req.user._id.toString();

    const requesterId = ticket.requester?._id?.toString();
    const assignedToId = ticket.assignedTo?._id?.toString();

    const isRequester = requesterId === userId;
    const isAssignedTo = assignedToId === userId;
    const isAdmin = req.user.role === "admin";

    if (!isRequester && !isAssignedTo && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to view this ticket",
      });
    }

    return res.status(200).json({
      success: true,
      ticket,
    });
  } catch (error) {
    console.error("Get ticket error:", error.message);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to fetch ticket",
    });
  }
};

// Update Ticket (Admin and Assigned Agent)
export const updateTicket = async (req, res) => {
  try {
    const { id } = req.params;

    const ticket = await Ticketmodel.findById(id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    const userId = req.user._id.toString();
    const assignedToId = ticket.assignedTo?.toString();

    const isAdmin = req.user.role === "admin";
    const isAgent = req.user.role === "agent";

    // Only admin and assigned agent can update
    if (!isAdmin && !isAgent) {
      return res.status(403).json({
        success: false,
        message: "You cannot update this ticket",
      });
    }

    // Agent can update only assigned tickets
    if (isAgent && assignedToId !== userId) {
      return res.status(403).json({
        success: false,
        message: "You can only update tickets assigned to you",
      });
    }

    const { subject, description, category, priority, status, assignedTo } =
      req.body;

    // Update allowed fields
    if (subject !== undefined) ticket.subject = subject.trim();
    if (description !== undefined) ticket.description = description.trim();
    if (category !== undefined) ticket.category = category;
    if (priority !== undefined) ticket.priority = priority;

    // Admin and Agent can update status
    if (status !== undefined) {
      ticket.status = status;
    }

    // Only Admin can assign tickets
    if (assignedTo !== undefined) {
      if (!isAdmin) {
        return res.status(403).json({
          success: false,
          message: "Only admin can assign tickets",
        });
      }

      if (assignedTo !== null) {
        const agent = await User.findOne({
          _id: assignedTo,
          role: "agent",
        });

        if (!agent) {
          return res.status(400).json({
            success: false,
            message: "Invalid agent ID",
          });
        }
      }

      ticket.assignedTo = assignedTo;
    }

    const updatedTicket = await ticket.save();

    return res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      ticket: updatedTicket,
    });
  } catch (error) {
    console.error("Update ticket error:", error.message);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID or field value",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update ticket",
    });
  }
};

// Delete Ticket (Admin only)
export const deleteTicket = async (req, res) => {
  try {
    const { id } = req.params;

    const ticket = await Ticketmodel.findByIdAndDelete(id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    console.error("Delete ticket error:", error.message);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to delete ticket",
    });
  }
};

// Add Comment to Ticket
export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text, internal = false } = req.body;

    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Comment text is required",
      });
    }

    if (typeof internal !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Internal must be a boolean value",
      });
    }

    const ticket = await Ticketmodel.findById(id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    const userId = req.user._id.toString();

    const requesterId = ticket.requester?.toString();
    const assignedToId = ticket.assignedTo?.toString();

    // Check ticket access permission
    const isAdmin = req.user.role === "admin";
    const isAgent = req.user.role === "agent";
    const isRequester = requesterId === userId;
    const isAssignedTo = assignedToId === userId;

    if (!isAdmin && !isRequester && !isAssignedTo) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to comment on this ticket",
      });
    }

    // Only admin and agent can add internal comments
    if (internal && !isAdmin && !isAgent) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to add internal comments",
      });
    }

    ticket.comments.push({
      author: req.user._id,
      text: text.trim(),
      internal,
    });

    await ticket.save();

    const newComment = ticket.comments[ticket.comments.length - 1];

    return res.status(201).json({
      success: true,
      message: "Comment added successfully",
      comment: newComment,
    });
  } catch (error) {
    console.error("Add comment error:", error.message);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to add comment",
    });
  }
};
