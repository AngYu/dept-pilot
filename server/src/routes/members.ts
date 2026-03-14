import { Router } from "express";

export const membersRouter = Router();

// TODO: CRUD endpoints
membersRouter.get("/", (_req, res) => {
  res.json([]);
});
