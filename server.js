require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { connectDB } = require("./config/db");
const healthRoutes = require("./routes/healthRoutes");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const goalRoutes = require("./routes/goalRoutes");
const habitRoutes = require("./routes/habitRoutes");
const studyRoutes = require("./routes/studyRoutes");
const communityRoutes = require("./routes/communityRoutes");
const volunteerRoutes = require("./routes/volunteerRoutes");
const greenlifeRoutes = require("./routes/greenlifeRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

const allowedOrigins = (process.env.FRONTEND_ORIGIN || "http://127.0.0.1:8000,http://localhost:8000")
  .split(",")
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    const error = new Error("Origin is not allowed by CORS.");
    error.statusCode = 403;
    callback(error);
  },
  credentials: true
}));
app.use(express.json({ limit: "1mb"}));

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/study", studyRoutes);
app.use("/api/community", communityRoutes);
app.use("/api/volunteer", volunteerRoutes);
app.use("/api/greenlife", greenlifeRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use(notFound);
app.use(errorHandler);

async function startServer() {
  try {
    await connectDB();
  } catch (error) {
    console.error(`Database startup failed: ${error.message}`);
    process.exitCode = 1;
    return null;
  }

  const port = Number(process.env.PORT) || 5000;
  return app.listen(port, () => {
    console.log(`LifeOS backend listening on http://127.0.0.1:${port}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
