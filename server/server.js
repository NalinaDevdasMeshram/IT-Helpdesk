import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoute from "./routes/authRoute.js";
import adminRoute from "./routes/adminRoute.js";
import ticketRoute from "./routes/ticketRoute.js";
import reportRoute from "./routes/reportRoute.js";
import agentRoute from "./routes/agentRoute.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

//Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "IT Help Desk API is running successfully!",
  });
});

//API routes
app.use("/api/auth", authRoute);
app.use("/api/admin", adminRoute);
app.use("/api/agent", agentRoute);
app.use("/api/tickets", ticketRoute);
app.use("/api/report", reportRoute);

//Start server after database connection
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Help Desk server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
