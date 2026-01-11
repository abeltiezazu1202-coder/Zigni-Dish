import { db } from "./db";
import { likes, type Like } from "@shared/schema";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  getLikes(): Promise<number>;
  incrementLikes(): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  async getLikes(): Promise<number> {
    const [row] = await db.select().from(likes).limit(1);
    if (!row) {
      // Initialize if not exists
      const [newRow] = await db.insert(likes).values({ count: 0 }).returning();
      return newRow.count;
    }
    return row.count;
  }

  async incrementLikes(): Promise<number> {
    // Ensure row exists first
    const [row] = await db.select().from(likes).limit(1);
    if (!row) {
      const [newRow] = await db.insert(likes).values({ count: 1 }).returning();
      return newRow.count;
    }

    const [updated] = await db
      .update(likes)
      .set({ count: sql`${likes.count} + 1` })
      .where(eq(likes.id, row.id))
      .returning();
    return updated.count;
  }
}

export const storage = new DatabaseStorage();
