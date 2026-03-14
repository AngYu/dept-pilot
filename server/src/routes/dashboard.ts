import { Router } from "express";

export const dashboardRouter = Router();

// TODO: Dashboard summary endpoint
dashboardRouter.get("/", (_req, res) => {
  res.json({
    totalProducts: 0,
    totalFeatures: 0,
    totalTasks: 0,
    blockedTasks: 0,
    activeAlerts: 0,
  });
});
