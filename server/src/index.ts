import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import studentRoutes from "./routes/students";

dotenv.config();

const { PORT, MONGO_URI } = process.env;

if (!PORT || !MONGO_URI) {
  console.error(
    "Missing required env vars: PORT, MONGO_URI — please check .env file",
  );
  process.exit(1);
}

const app = express();

app.use(cors());
app.use(express.json());

// Root route 
app.get("/", (req, res) => {
  res.send("Student Attendance API is running");
});

// Health check route 
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Server is running",
    time: new Date().toISOString(),
  });
});

app.use("/api/students", studentRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(Number(PORT), () =>
      console.log(`Server running on port ${PORT}`),
    );
  })
  .catch((err: Error) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
