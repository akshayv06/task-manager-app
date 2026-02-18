// src/app.ts
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes";
// import taskRoutes from "./routes/task.routes"; // Later for Task CRUD
import taskRoutes from "./routes/task.routes"; // Task routes (protected)

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
// app.use("/api/tasks", taskRoutes); // Later
// Task routes (protected)
app.use("/api/tasks", taskRoutes);

export default app;
