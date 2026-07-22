import { getDb } from "@/shared/lib/db";
import { products } from "@/backend/db/schema";
import type { ProductRow, NewProductRow } from "@/backend/db/schema";
import { eq, and, lte, asc, desc, sql, type SQL } from "drizzle-orm";

export interface ProductFilter {
  activeOnly?: boolean;
  featuredOnly?: boolean;
  category?: string;
}

function buildConditions(filter: ProductFilter): SQL | undefined {
  const conditions: SQL[] = [];
  if (filter.activeOnly) conditions.push(eq(products.isActive, true));
  if (filter.featuredOnly) conditions.push(eq(products.isFeatured, true));
  if (filter.category) conditions.push(eq(products.category, filter.category));
  return conditions.length ? and(...conditions) : undefined;
}

export const productRepository = {
  async findMany(filter: ProductFilter = {}): Promise<ProductRow[]> {
    const db = await getDb();
    return db
      .select()
      .from(products)
      .where(buildConditions(filter))
      .orderBy(desc(products.createdAt));
  },

  async findById(id: string): Promise<ProductRow | null> {
    const db = await getDb();
    const rows = await db.select().from(products).where(eq(products.id, id)).limit(1);
    return rows[0] ?? null;
  },

  async findBySlug(slug: string): Promise<ProductRow | null> {
    const db = await getDb();
    const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
    return rows[0] ?? null;
  },

  async create(data: Partial<NewProductRow>): Promise<ProductRow> {
    const db = await getDb();
    const now = new Date().toISOString();
    const row: NewProductRow = {
      id: crypto.randomUUID(),
      name: data.name!,
      slug: data.slug!,
      category: data.category!,
      description: data.description!,
      imageUrl: data.imageUrl!,
      price: data.price!,
      weightOptions: data.weightOptions ?? [],
      stock: data.stock ?? 0,
      isFeatured: data.isFeatured ?? false,
      isActive: data.isActive ?? true,
      createdAt: now,
      updatedAt: now,
    };
    await db.insert(products).values(row);
    return row as ProductRow;
  },

  async update(id: string, data: Partial<NewProductRow>): Promise<ProductRow | null> {
    const db = await getDb();
    const updatedAt = new Date().toISOString();
    await db
      .update(products)
      .set({ ...data, updatedAt })
      .where(eq(products.id, id));
    return this.findById(id);
  },

  async deleteById(id: string): Promise<boolean> {
    const db = await getDb();
    const deleted = await db
      .delete(products)
      .where(eq(products.id, id))
      .returning({ id: products.id });
    return deleted.length > 0;
  },

  async count(filter: ProductFilter = {}): Promise<number> {
    const db = await getDb();
    const result = await db
      .select({ count: sql<number>`count(*)` })
      .from(products)
      .where(buildConditions(filter));
    return result[0]?.count ?? 0;
  },

  async lowStock(threshold: number): Promise<ProductRow[]> {
    const db = await getDb();
    return db
      .select()
      .from(products)
      .where(and(eq(products.isActive, true), lte(products.stock, threshold)))
      .orderBy(asc(products.stock));
  },
};
