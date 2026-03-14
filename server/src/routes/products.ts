import { Router } from "express";

export const productsRouter = Router();

// TODO: CRUD endpoints
productsRouter.get("/", (_req, res) => {
  res.json([]);
});
