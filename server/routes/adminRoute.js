import express from "express";
import { protect, allow } from "../middleware/auth.js";
const router = express.Router();
import {
  admin_register,
  admin_login,
} from "../controllers/adminAuthController.js";

//register admin details
router.post("/register_admin", admin_register);

//get the admin loggin
router.post("/login_admin", admin_login);

export default router;
