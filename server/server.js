import express from "express";
import dotenv from "dotenv";
import cors from "cors";
const app = express();
dotenv.config();
const PORT = process.env.PORT;
import connectDB from "./config/db.js";
import authRoute from "./routes/authRoute.js";
import adminRoute from "./routes/adminRoute.js";
import ticketRoute from "./routes/ticketRoute.js";
import reportRoute from "./routes/reportRoute.js";
import agentRoute from "./routes/agentRoute.js";

//connecting database
connectDB();

app.use(cors());
// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Home
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "IT Help Desk API is running successfully!",
  });
});
//routes
app.use("/api/auth", authRoute);
app.use("/api/admin", adminRoute);
app.use("/api/agent", agentRoute);
app.use("/api/tickets", ticketRoute);
app.use("/api/report", reportRoute);

app.listen(PORT, () => {
  console.log(`helpdesk is running  on port ${PORT}`);
});
