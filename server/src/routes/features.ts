import { Router } from "express";

export const featuresRouter = Router();

// TODO: CRUD endpoints
featuresRouter.get("/", (_req, res) => {
  res.json([]);
});
