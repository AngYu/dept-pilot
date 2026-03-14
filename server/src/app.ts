import express from "express";
import cors from "cors";

import { productsRouter } from "./routes/products.js";
import { featuresRouter } from "./routes/features.js";
import { tasksRouter } from "./routes/tasks.js";
import { membersRouter } from "./routes/members.js";
import { departmentsRouter } from "./routes/departments.js";
import { pmChatRouter } from "./routes/pm-chat.js";
import { alertsRouter } from "./routes/alerts.js";
import { dashboardRouter } from "./routes/dashboard.js";

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// API routes
app.use("/api/products", productsRouter);
app.use("/api/features", featuresRouter);
app.use("/api/tasks", tasksRouter);
app.use("/api/members", membersRouter);
app.use("/api/departments", departmentsRouter);
app.use("/api/pm", pmChatRouter);
app.use("/api/alerts", alertsRouter);
app.use("/api/dashboard", dashboardRouter);

export { app };
