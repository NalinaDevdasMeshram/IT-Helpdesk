import Ticket from "../models/Ticket.js";
import User from "../models/User.js";

export const adminDashboard = async (req, res) => {
  try {
    // Total tickets
    const totalTickets = await Ticket.countDocuments();

    // Tickets by status
    const pendingTickets = await Ticket.countDocuments({
      status: "PENDING",
    });

    const inProgressTickets = await Ticket.countDocuments({
      status: "IN-PROGRESS",
    });

    const resolvedTickets = await Ticket.countDocuments({
      status: "RESOLVED",
    });

    const closedTickets = await Ticket.countDocuments({
      status: "CLOSED",
    });

    // Total users
    const totalEmployees = await User.countDocuments({
      role: "employee",
    });

    const totalAgents = await User.countDocuments({
      role: "agent",
    });

    return res.status(200).json({
      success: true,
      dashboard: {
        totalTickets,
        pendingTickets,
        inProgressTickets,
        resolvedTickets,
        closedTickets,
        totalEmployees,
        totalAgents,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Agent Dashboard
export const agentDashboard = async (req, res) => {
  try {
    //Get logged-in agent ID
    const agentId = req.user._id;
    //total assigned ticket
    const totalTickets = await Ticket.countDocuments({ assignedTo: agentId });
    // pending Tickets
    const pendingTicket = await Ticket.countDocuments({
      assignedTo: agentId,
      status: "PENDING",
    });
    // IN-PROCESS Tickets
    const inProgressTickets = await Ticket.countDocuments({
      assignedTo: agentId,
      status: "IN-PROGRESS",
    });
    // Resolved Tickets
    const resolvedTickets = await Ticket.countDocuments({
      assignedTo: agentId,
      status: "RESOLVED",
    });
    // Closed Tickets
    const closedTickets = await Ticket.countDocuments({
      assignedTo: agentId,
      status: "CLOSED",
    });

    return res.status(200).json({
      success: true,
      message: "Dashboard Create Successfully",
      dashboard: {
        totalTickets,
        pendingTicket,
        inProgressTickets,
        resolvedTickets,
        closedTickets,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
