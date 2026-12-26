import User from "../models/User.js";
import Ticket from "../models/Ticket.js";
import jwt from "jsonwebtoken";
// Generate token
const tokenSign = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};
export const createAgent = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const normalEmail = email.trim().toLowerCase();

    // Check existing user
    const existingUser = await User.findOne({
      email: normalEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Create agent
    const agent = await User.create({
      name: name.trim(),
      email: normalEmail,
      password,
      role: "agent",
    });

    return res.status(201).json({
      success: true,
      message: "Agent created successfully",
      agent: {
        id: agent._id,
        name: agent.name,
        email: agent.email,
        role: agent.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Agent Login Dashboard

export const loginAgent = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const agent = await User.findOne({
      email: email.trim().toLowerCase(),
      role: "agent",
    }).select("+password");

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: "Agent not found",
      });
    }

    const isPasswordMatch = await agent.matchPassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = tokenSign(agent._id);

    return res.status(200).json({
      success: true,

      message: "Agent login successful",
      token,
      user: {
        id: agent._id,
        name: agent.name,
        email: agent.email,
        role: agent.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get tickets assigned to logged-in Agent
export const getMyAssignedTickets = async (req, res) => {
  try {
    const agentId = req.user._id;

    const tickets = await Ticket.find({
      assignedTo: agentId,
    })
      .populate("requester", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Assigned tickets fetched successfully",
      totalTickets: tickets.length,
      tickets,
    });
  } catch (error) {
    console.error("Get assigned tickets error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch assigned tickets",
    });
  }
};
