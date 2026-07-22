import { getDb } from "@/shared/lib/db";
import { orders } from "@/backend/db/schema";
import type { OrderRow, NewOrderRow } from "@/backend/db/schema";
import { eq, and, like, gte, lte, desc, inArray, sql, type SQL } from "drizzle-orm";
import type { OrderStatus } from "@/shared/lib/validators";

export interface OrderFilter {
  status?: OrderStatus;
  phone?: string;
  fromDate?: Date;
  toDate?: Date;
}

function buildConditions(filter: OrderFilter): SQL | undefined {
  const conditions: SQL[] = [];
  if (filter.status) conditions.push(eq(orders.status, filter.status));
  if (filter.phone) conditions.push(like(orders.customerPhone, `%${filter.phone}%`));
  if (filter.fromDate) conditions.push(gte(orders.createdAt, filter.fromDate.toISOString()));
  if (filter.toDate) conditions.push(lte(orders.createdAt, filter.toDate.toISOString()));
  return conditions.length ? and(...conditions) : undefined;
}

export const orderRepository = {
  async findMany(filter: OrderFilter = {}): Promise<OrderRow[]> {
    const db = await getDb();
    return db
      .select()
      .from(orders)
      .where(buildConditions(filter))
      .orderBy(desc(orders.createdAt));
  },

  async findById(id: string): Promise<OrderRow | null> {
    const db = await getDb();
    const rows = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
    return rows[0] ?? null;
  },

  async create(data: Partial<NewOrderRow>): Promise<OrderRow> {
    const db = await getDb();
    const now = new Date().toISOString();
    const row: NewOrderRow = {
      id: crypto.randomUUID(),
      customerName: data.customerName!,
      customerPhone: data.customerPhone!,
      customerAddress: data.customerAddress!,
      notes: data.notes ?? "",
      items: data.items ?? [],
      subtotal: data.subtotal!,
      status: data.status ?? "New",
      paymentLink: data.paymentLink,
      createdAt: now,
      updatedAt: now,
    };
    await db.insert(orders).values(row);
    return row as OrderRow;
  },

  async update(id: string, data: Partial<NewOrderRow>): Promise<OrderRow | null> {
    const db = await getDb();
    const updatedAt = new Date().toISOString();
    await db
      .update(orders)
      .set({ ...data, updatedAt })
      .where(eq(orders.id, id));
    return this.findById(id);
  },

  async count(filter: OrderFilter = {}): Promise<number> {
    const db = await getDb();
    const result = await db
      .select({ count: sql<number>`count(*)` })
      .from(orders)
      .where(buildConditions(filter));
    return result[0]?.count ?? 0;
  },

  async sumRevenue(statuses: OrderStatus[]): Promise<number> {
    const db = await getDb();
    const result = await db
      .select({ total: sql<number>`coalesce(sum(${orders.subtotal}), 0)` })
      .from(orders)
      .where(inArray(orders.status, statuses));
    return result[0]?.total ?? 0;
  },
};
