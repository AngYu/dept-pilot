import { Router } from "express";

export const alertsRouter = Router();

// TODO: Schedule alerts endpoints
alertsRouter.get("/", (_req, res) => {
  res.json([]);
});
