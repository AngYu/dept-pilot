import { Router } from "express";

export const tasksRouter = Router();

// TODO: CRUD endpoints
tasksRouter.get("/", (_req, res) => {
  res.json([]);
});
