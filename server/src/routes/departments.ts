import { Router } from "express";

export const departmentsRouter = Router();

// TODO: CRUD endpoints
departmentsRouter.get("/", (_req, res) => {
  res.json([]);
});
