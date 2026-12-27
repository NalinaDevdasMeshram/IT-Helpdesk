import User from "../models/User.js";
import jwt from "jsonwebtoken";

const tokenSign = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

//Admin Register
export const admin_register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: "All Field Required." });
    }
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        json: "Password must be at least 8 characters",
      });
    }

    //check whether an admin already exist
    const roleAdmin = await User.exists({ role: "admin" });
    if (roleAdmin) {
      return res
        .status(403)
        .json({ success: false, message: "admin user already exist." });
    }
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res
        .status(409)
        .json({ success: false, message: "User already exist." });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: "admin",
    });
    return res.status(201).json({
      success: true,
      token: tokenSign(user._id),
      message: "Admin Registration Successful!",
      user: user,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//Admin Login
export const admin_login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email?.trim() || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All feild required" });
    }
    const userExist = await User.findOne({ email }).select("+password");
    if (!userExist) {
      return res
        .status(409)
        .json({ success: false, message: "Invalid email or password" });
    }

    //check admin role
    if (userExist.role !== "admin") {
      return res
        .status(403)
        .json({ success: false, message: "Access denied. Admin only." });
    }
    //verify password
    const isPasswordMatch = await userExist.matchPassword(password);

    //matching password
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    // Generate JWT token
    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      token: tokenSign(userExist._id),
      user: {
        id: userExist._id,
        name: userExist.name,
        email: userExist.email,
        role: userExist.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
