import { Router } from "express";

export const pmChatRouter = Router();

// TODO: PM Agent conversation endpoint
pmChatRouter.post("/chat", (_req, res) => {
  res.json({ message: "PM Agent not yet implemented" });
});

pmChatRouter.get("/conversations", (_req, res) => {
  res.json([]);
});
