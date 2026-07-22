# Namkeen 420

A production-quality MVP for an Indian namkeen/snacks ordering website with an admin panel, built with **Next.js (App Router)**, **TypeScript**, **Cloudflare D1/R2**, and **Tailwind CSS** — deployed serverless on **Cloudflare Workers**.

Customers browse the catalog, add items to a cart, and place an order that is saved to D1 and handed off to WhatsApp with a prefilled message. Admins manage products and orders from a JWT-protected panel and upload product images straight to R2.

## Tech stack

- Next.js App Router + TypeScript, deployed to Cloudflare Workers via `@opennextjs/cloudflare`
- Cloudflare D1 (SQLite) + Drizzle ORM
- Cloudflare R2 for product image storage
- Tailwind CSS v3
- Next.js API routes as the backend (no separate Express server)
- `bcryptjs` for password hashing, `jose` for JWT (edge-compatible middleware)
- `zod` for input validation, `zustand` for the cart store

## Architecture

The codebase is split by runtime/domain. `src/app` stays as the Next.js route
layer, while storefront code, admin code, backend code, and shared contracts live
in separate folders.

Server-rendered pages can call backend services directly for initial data. Client
mutations go through small API helper modules and then through Next.js API
routes.

```
Server page / API route
  -> backend service (business logic)
  -> backend repository (DB queries via Drizzle)
  -> Drizzle schema (src/backend/db/schema.ts)
  -> Cloudflare D1
```

```
Client component
  -> website/admin/shared API helper
  -> /api/* route
  -> backend service
  -> backend repository
  -> D1
```

```
src/
  app/            # Next.js route layer: public pages, admin pages, API routes
  website/        # public storefront UI, cart store, checkout, website APIs
  admin/          # admin UI, admin forms, login/logout, image upload helpers
  backend/        # services, repositories, Drizzle schema (db/), seed script
  shared/         # shared types, validators, auth/db/env helpers, UI badges
  middleware.ts   # protects /admin/* pages (Edge runtime)
```

Rules enforced:
- Route files stay thin and delegate business behavior to backend services.
- Server pages fetch initial data through `src/backend/services/*`.
- Client-side mutations use API helpers in `src/website/services`,
  `src/admin/services`, or `src/shared/services`.
- Backend services contain business logic and call repositories.
- Backend repositories contain database queries (Drizzle against D1).
- The D1 table schema lives only in `src/backend/db/schema.ts`.
- Shared validation lives in `src/shared/lib/validators.ts`.
- No DB logic in React components; no business logic in route files.
- The D1/R2 bindings are only reachable in the Workers runtime, so
  `src/shared/lib/db.ts` reads them via `getCloudflareContext()`.

> Note: public pages use a `(shop)` route group so the storefront shares one
> Navbar/Footer shell. URLs are unchanged (`/`, `/products`, `/cart`,
> `/checkout`).

## Rendering strategy (SSR / ISR / CSR)

| Area | Strategy | Why |
| --- | --- | --- |
| Home page | **ISR** (`revalidate = 60`) | Public, SEO-friendly catalog; refreshes periodically. |
| Product listing | **ISR** (`revalidate = 60`) | Catalog is public; search/filter/sort are done client-side. |
| Cart | **CSR** | Cart lives in `localStorage` and is fully interactive. |
| Checkout | **CSR** | Interactive form, posts the order, then opens WhatsApp. |
| Add to cart / filters | **CSR** | Per-user, highly interactive. |
| Admin dashboard | **SSR** (`force-dynamic`) | Must be fresh and protected. |
| Admin orders + order detail | **SSR** | Fresh, protected, filterable. |
| Admin product management | **SSR** list + **CSR** forms | Fresh data; interactive editing. |

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment files

Copy `.dev.vars.example` to `.dev.vars` (used by `wrangler dev`/`preview`, and
gitignored) and fill in real values:

```bash
cp .dev.vars.example .dev.vars
```

```
JWT_SECRET=change_this_to_a_long_secret
ADMIN_EMAIL=admin@namkeen420.com
ADMIN_PASSWORD=admin123
NEXT_PUBLIC_BUSINESS_WHATSAPP_NUMBER=91XXXXXXXXXX
NEXT_PUBLIC_APP_URL=http://localhost:3000
R2_PUBLIC_URL=https://pub-xxxx.r2.dev
```

`.env.development.local` / `.env.production.local` still hold the same
`NEXT_PUBLIC_*` vars for plain `next dev`/`next build` (Next.js inlines
`NEXT_PUBLIC_*` at build time either way).

> **Change the WhatsApp number** in `NEXT_PUBLIC_BUSINESS_WHATSAPP_NUMBER`
> (format `91XXXXXXXXXX`, country code + number, digits only). This is the
> number customer orders are sent to. The helper that builds messages lives in
> `src/shared/lib/whatsapp.ts`.

> Product image uploads go straight to a Cloudflare R2 bucket via
> `/api/upload` (see `src/app/api/upload/route.ts`); admins can still paste an
> image URL manually from the product form.

### 3. Provision Cloudflare resources (one-time)

```bash
npx wrangler login
# production
npx wrangler d1 create gupta-snack             # paste database_id into wrangler.jsonc (top level)
npx wrangler r2 bucket create snack-images
npx wrangler r2 bucket dev-url enable snack-images        # prints the public pub-*.r2.dev URL
# staging
npx wrangler d1 create gupta-snack-staging     # paste database_id into wrangler.jsonc (env.staging)
npx wrangler r2 bucket create snack-images-staging
npx wrangler r2 bucket dev-url enable snack-images-staging
```

Put each bucket's `pub-*.r2.dev` URL into the matching `R2_PUBLIC_URL` (the
`vars` block for that environment in `wrangler.jsonc`, and the matching
`.env.*.local` for local/build use).

### 4. Run migrations and seed the database

```bash
npm run db:generate         # generate SQL migrations from src/backend/db/schema.ts
npm run db:migrate:local    # apply them to the local D1 (or db:migrate:remote for prod)
npm run seed:dev            # inserts the 8 starter products + admin user
```

Use `seed:prod` / `db:migrate:remote` only when you intentionally want to
touch the production D1 database.

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Note: routes that touch
D1/R2 (most of the API) only work under the real Workers runtime, so for
full-stack local testing use:

```bash
npm run preview
```

### 6. Deploy

```bash
npm run deploy            # production (gsnack.shop)
npm run deploy:staging    # staging (staging.gsnack.shop)
```

## Environments

There are two deployed environments, each with fully isolated Cloudflare
resources so staging can never touch production data:

| | Production | Staging |
| --- | --- | --- |
| Domain | `gsnack.shop`, `www.gsnack.shop` | `staging.gsnack.shop` |
| Worker | `namkeen420` | `namkeen420-staging` |
| D1 database | `gupta-snack` | `gupta-snack-staging` |
| R2 bucket | `snack-images` | `snack-images-staging` |
| Build-time env file | `.env.production.local` | `.env.staging.local` |
| wrangler config | top-level of `wrangler.jsonc` | `env.staging` block |

Production is the top-level `wrangler.jsonc` config (deployed with no `--env`);
staging lives under the `env.staging` block (deployed with `--env staging`).

- **Build-time public vars** (`NEXT_PUBLIC_*`) are inlined by `next build` from
  the matching `.env.<env>.local` file — the deploy scripts load the right one
  via `dotenv-cli`.
- **Runtime bindings** (D1, R2) and the non-secret `R2_PUBLIC_URL` come from the
  `wrangler.jsonc` env block.
- **Secrets** (`JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`) are per-Worker:
  set with `wrangler secret put <NAME>` for production and
  `wrangler secret put <NAME> --env staging` for staging.

Per-environment DB commands:

```bash
npm run db:migrate:staging   # apply migrations to staging D1
npm run db:migrate:remote    # apply migrations to production D1
npm run seed:staging         # seed staging D1
npm run seed:prod            # seed production D1
npm run preview:staging      # local full-stack run against staging bindings
```

## Admin login

- URL: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- Email: value of `ADMIN_EMAIL` (default `admin@namkeen420.com`)
- Password: value of `ADMIN_PASSWORD` (default `admin123`)

Auth uses a JWT stored in an httpOnly cookie. `src/middleware.ts` protects all
`/admin/*` pages; admin API routes additionally enforce auth in their handlers.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run seed` | Seed the development database |
| `npm run seed:dev` | Seed with `.env.development.local` |
| `npm run seed:prod` | Seed with `.env.production.local` |

## API routes

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/api/auth/login` | public |
| POST | `/api/auth/logout` | public |
| GET | `/api/auth/me` | admin |
| GET | `/api/products` | public (`?all=true` is admin) |
| POST | `/api/products` | admin |
| GET | `/api/products/:id` | public |
| PUT | `/api/products/:id` | admin |
| DELETE | `/api/products/:id` | admin |
| POST | `/api/orders` | public (checkout) |
| GET | `/api/orders` | admin |
| GET | `/api/orders/:id` | admin |
| PUT | `/api/orders/:id` | admin (updates status) |
| PUT | `/api/orders/:id/status` | admin |
| PUT | `/api/orders/:id/payment-link` | admin |

All responses use a consistent envelope: `{ success, data }` or
`{ success, error: { message } }`.

## MVP boundaries

Included: catalog, cart, checkout, WhatsApp order, admin login, dashboard,
product CRUD, order management, manual payment-link field.

Not included yet: Razorpay automatic payment links, customer accounts, delivery
tracking, multi-vendor, inventory batches, coupons, reviews.
