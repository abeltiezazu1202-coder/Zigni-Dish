import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.likes.get.path, async (req, res) => {
    const count = await storage.getLikes();
    res.json({ count });
  });

  app.post(api.likes.increment.path, async (req, res) => {
    const count = await storage.incrementLikes();
    res.json({ count });
  });

  return httpServer;
}
