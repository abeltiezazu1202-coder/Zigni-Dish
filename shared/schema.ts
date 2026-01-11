import { pgTable, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const likes = pgTable("likes", {
  id: serial("id").primaryKey(),
  count: integer("count").notNull().default(0),
});

export const insertLikeSchema = createInsertSchema(likes);

export type Like = typeof likes.$inferSelect;
export type InsertLike = z.infer<typeof insertLikeSchema>;
