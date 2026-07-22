import { getDb } from "@/shared/lib/db";
import { users } from "@/backend/db/schema";
import type { UserRow, NewUserRow } from "@/backend/db/schema";
import { eq } from "drizzle-orm";

export const userRepository = {
  async findByEmail(email: string): Promise<UserRow | null> {
    const db = await getDb();
    const rows = await db
      .select()
      .from(users)
      .where(eq(users.email, email.toLowerCase()))
      .limit(1);
    return rows[0] ?? null;
  },

  async findById(id: string): Promise<UserRow | null> {
    const db = await getDb();
    const rows = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return rows[0] ?? null;
  },

  async create(data: Partial<NewUserRow>): Promise<UserRow> {
    const db = await getDb();
    const now = new Date().toISOString();
    const row: NewUserRow = {
      id: crypto.randomUUID(),
      name: data.name!,
      email: data.email!.toLowerCase(),
      passwordHash: data.passwordHash!,
      role: data.role ?? "admin",
      createdAt: now,
      updatedAt: now,
    };
    await db.insert(users).values(row);
    return row as UserRow;
  },

  async upsertByEmail(
    email: string,
    data: Partial<NewUserRow>
  ): Promise<UserRow | null> {
    const db = await getDb();
    const normalizedEmail = email.toLowerCase();
    const existing = await this.findByEmail(normalizedEmail);
    const now = new Date().toISOString();

    if (existing) {
      await db
        .update(users)
        .set({ ...data, email: normalizedEmail, updatedAt: now })
        .where(eq(users.email, normalizedEmail));
      return this.findByEmail(normalizedEmail);
    }

    const row: NewUserRow = {
      id: crypto.randomUUID(),
      name: data.name!,
      email: normalizedEmail,
      passwordHash: data.passwordHash!,
      role: data.role ?? "admin",
      createdAt: now,
      updatedAt: now,
    };
    await db.insert(users).values(row);
    return row as UserRow;
  },
};
