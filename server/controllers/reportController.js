import Ticket from "../models/Ticket.js";
import User from "../models/User.js";

// Admin Dashboard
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
    const pendingTickets = await Ticket.countDocuments({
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
        pendingTickets,
        inProgressTickets,
        resolvedTickets,
        closedTickets,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// employee Dashboard
export const employeeDashboard = async (req, res) => {
  try {
    // get the employee logged In
    const employeeId = req.user._id;
    //filter tickets created by id
    const filters = {
      requester: employeeId,
    };
    // count all ticket
    const totalTickets = await Ticket.countDocuments(filters);
    // count pending ticket
    const pendingTickets = await Ticket.countDocuments({
      ...filters,
      status: "PENDING",
    });
    // count inprogress ticket
    const inProgressTickets = await Ticket.countDocuments({
      ...filters,
      status: "IN-PROGRESS",
    });

    // count Resolved ticket
    const resolvedTickets = await Ticket.countDocuments({
      ...filters,
      status: "RESOLVED",
    });
    // count closed ticket
    const closedTickets = await Ticket.countDocuments({
      ...filters,
      status: "CLOSED",
    });

    return res.status(200).json({
      status: true,
      dashboard: {
        totalTickets,
        pendingTickets,
        inProgressTickets,
        resolvedTickets,
        closedTickets,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// report prioprity
export const ticketPriorityReport = async (req, res) => {
  try {
    const priorityReport = await Ticket.aggregate([
      {
        $group: {
          _id: "$priority",
          total: { $sum: 1 },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      message: "Ticket priority report fetched successfully",
      priorityReport,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Ticket Category
export const ticketCategoryReport = async (req, res) => {
  try {
    const categoryReport = await Ticket.aggregate([
      {
        $group: {
          _id: "$category",
          total: { $sum: 1 },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      message: "Ticket category report fetched successfully",
      categoryReport,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Recent Ticket
export const recentTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find()
      .populate("requester", "name email")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 })
      .limit(10);

    return res.status(200).json({
      success: true,
      message: "Recent tickets fetched successfully",
      totalTickets: tickets.length,
      tickets,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// agent ticket wise
export const agentTicketReport = async (req, res) => {
  try {
    const report = await Ticket.aggregate([
      {
        $match: {
          assignedTo: { $ne: null },
        },
      },
      {
        $group: {
          _id: "$assignedTo",
          totalTickets: { $sum: 1 },
        },
      },
      {
        $sort: {
          totalTickets: -1,
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "agent",
        },
      },
      {
        $unwind: "$agent",
      },
      {
        $project: {
          _id: 0,
          agentId: "$agent._id",
          agentName: "$agent.name",
          agentEmail: "$agent.email",
          totalTickets: 1,
        },
      },
    ]);
    return res.status(200).json({
      success: true,
      message: "Agent ticket report fetched successfully",
      report,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
