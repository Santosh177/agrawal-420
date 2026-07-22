import dotenv from "dotenv";

// SEED_ENV selects which env file to hash the admin credentials from and which
// D1 target the accompanying npm script writes to (development | staging | production).
const seedEnv = process.env.SEED_ENV ?? "development";
const envFile =
  seedEnv === "production"
    ? ".env.production.local"
    : seedEnv === "staging"
      ? ".env.staging.local"
      : ".env.development.local";
dotenv.config({ path: envFile });

import { randomUUID } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { hashPassword } from "@/shared/lib/auth";
import { slugify } from "@/shared/lib/slug";
import { env } from "@/shared/lib/env";

const WEIGHTS = ["200g", "500g", "1kg"];

const products = [
  {
    name: "Aloo Bhujia",
    category: "Bhujia",
    description:
      "Classic spicy potato bhujia with a crisp bite and bold masala flavour.",
    price: 90,
    stock: 120,
    isFeatured: true,
  },
  {
    name: "Khatta Meetha",
    category: "Mixture",
    description:
      "A sweet and tangy mix of sev, boondi, peanuts and crunchy bits.",
    price: 110,
    stock: 80,
    isFeatured: true,
  },
  {
    name: "Masala Sev",
    category: "Sev",
    description: "Thin, crunchy gram-flour sev tossed with aromatic spices.",
    price: 85,
    stock: 60,
    isFeatured: false,
  },
  {
    name: "Moong Dal",
    category: "Dal",
    description: "Lightly salted, deep-fried split moong dal. Perfectly crisp.",
    price: 95,
    stock: 100,
    isFeatured: true,
  },
  {
    name: "Chana Jor Garam",
    category: "Dal",
    description: "Flattened, spiced black chana with a satisfying crunch.",
    price: 100,
    stock: 8,
    isFeatured: false,
  },
  {
    name: "Navratan Mix",
    category: "Mixture",
    description:
      "A royal nine-ingredient namkeen mixture with nuts and dry fruits.",
    price: 140,
    stock: 50,
    isFeatured: true,
  },
  {
    name: "Ratlami Sev",
    category: "Sev",
    description: "Famous Ratlami sev with a peppery, clove-forward kick.",
    price: 120,
    stock: 5,
    isFeatured: false,
  },
  {
    name: "Peanut Masala",
    category: "Nuts",
    description: "Crunchy coated masala peanuts, the perfect tea-time snack.",
    price: 80,
    stock: 200,
    isFeatured: false,
  },
];

function sqlString(value: string): string {
  return `'${value.replace(/'/g, "''")}'`;
}

function sqlJson(value: unknown): string {
  return sqlString(JSON.stringify(value));
}

/**
 * Generates idempotent SQL insert statements (drizzle/seed.sql) instead of
 * writing to the DB directly — D1 is only reachable via wrangler/the Worker
 * runtime, not a plain TCP connection from this Node script.
 */
async function seed() {
  const now = new Date().toISOString();
  const statements: string[] = [];

  for (const p of products) {
    const slug = slugify(p.name);
    const imageUrl = `https://placehold.co/600x450/f05e02/ffffff?text=${encodeURIComponent(p.name)}`;

    statements.push(
      `INSERT INTO products (id, name, slug, category, description, image_url, price, weight_options, stock, is_featured, is_active, created_at, updated_at)
VALUES (${sqlString(randomUUID())}, ${sqlString(p.name)}, ${sqlString(slug)}, ${sqlString(p.category)}, ${sqlString(p.description)}, ${sqlString(imageUrl)}, ${p.price}, ${sqlJson(WEIGHTS)}, ${p.stock}, ${p.isFeatured ? 1 : 0}, 1, ${sqlString(now)}, ${sqlString(now)})
ON CONFLICT(slug) DO UPDATE SET
  name = excluded.name,
  category = excluded.category,
  description = excluded.description,
  image_url = excluded.image_url,
  price = excluded.price,
  weight_options = excluded.weight_options,
  stock = excluded.stock,
  is_featured = excluded.is_featured,
  is_active = excluded.is_active,
  updated_at = excluded.updated_at;`
    );
    console.log(`  ✓ Product: ${p.name}`);
  }

  const passwordHash = await hashPassword(env.adminPassword);
  const adminEmail = env.adminEmail.toLowerCase();

  statements.push(
    `INSERT INTO users (id, name, email, password_hash, role, created_at, updated_at)
VALUES (${sqlString(randomUUID())}, ${sqlString("Namkeen 420 Admin")}, ${sqlString(adminEmail)}, ${sqlString(passwordHash)}, 'admin', ${sqlString(now)}, ${sqlString(now)})
ON CONFLICT(email) DO UPDATE SET
  name = excluded.name,
  password_hash = excluded.password_hash,
  updated_at = excluded.updated_at;`
  );
  console.log(`  ✓ Admin user: ${adminEmail}`);

  mkdirSync("drizzle", { recursive: true });
  writeFileSync("drizzle/seed.sql", statements.join("\n\n") + "\n");
  console.log(`\nWrote ${statements.length} statements to drizzle/seed.sql`);
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed generation failed:", error);
    process.exit(1);
  });
