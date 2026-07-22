INSERT INTO products (id, name, slug, category, description, image_url, price, weight_options, stock, is_featured, is_active, created_at, updated_at)
VALUES ('f3e64b9b-1d3c-4700-a7c6-690413cbd2de', 'Aloo Bhujia', 'aloo-bhujia', 'Bhujia', 'Classic spicy potato bhujia with a crisp bite and bold masala flavour.', 'https://placehold.co/600x450/f05e02/ffffff?text=Aloo%20Bhujia', 90, '["200g","500g","1kg"]', 120, 1, 1, '2026-07-22T12:57:13.259Z', '2026-07-22T12:57:13.259Z')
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
  updated_at = excluded.updated_at;

INSERT INTO products (id, name, slug, category, description, image_url, price, weight_options, stock, is_featured, is_active, created_at, updated_at)
VALUES ('5ed8732d-80f6-47eb-86b7-22e91222bdbe', 'Khatta Meetha', 'khatta-meetha', 'Mixture', 'A sweet and tangy mix of sev, boondi, peanuts and crunchy bits.', 'https://placehold.co/600x450/f05e02/ffffff?text=Khatta%20Meetha', 110, '["200g","500g","1kg"]', 80, 1, 1, '2026-07-22T12:57:13.259Z', '2026-07-22T12:57:13.259Z')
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
  updated_at = excluded.updated_at;

INSERT INTO products (id, name, slug, category, description, image_url, price, weight_options, stock, is_featured, is_active, created_at, updated_at)
VALUES ('25a2e1d5-de34-42d0-9d2e-4cf7788d555f', 'Masala Sev', 'masala-sev', 'Sev', 'Thin, crunchy gram-flour sev tossed with aromatic spices.', 'https://placehold.co/600x450/f05e02/ffffff?text=Masala%20Sev', 85, '["200g","500g","1kg"]', 60, 0, 1, '2026-07-22T12:57:13.259Z', '2026-07-22T12:57:13.259Z')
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
  updated_at = excluded.updated_at;

INSERT INTO products (id, name, slug, category, description, image_url, price, weight_options, stock, is_featured, is_active, created_at, updated_at)
VALUES ('c2c39391-71cf-4531-8359-01cfa0f5e395', 'Moong Dal', 'moong-dal', 'Dal', 'Lightly salted, deep-fried split moong dal. Perfectly crisp.', 'https://placehold.co/600x450/f05e02/ffffff?text=Moong%20Dal', 95, '["200g","500g","1kg"]', 100, 1, 1, '2026-07-22T12:57:13.259Z', '2026-07-22T12:57:13.259Z')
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
  updated_at = excluded.updated_at;

INSERT INTO products (id, name, slug, category, description, image_url, price, weight_options, stock, is_featured, is_active, created_at, updated_at)
VALUES ('a1f7ef9f-b8e7-4899-8286-45550f3438b6', 'Chana Jor Garam', 'chana-jor-garam', 'Dal', 'Flattened, spiced black chana with a satisfying crunch.', 'https://placehold.co/600x450/f05e02/ffffff?text=Chana%20Jor%20Garam', 100, '["200g","500g","1kg"]', 8, 0, 1, '2026-07-22T12:57:13.259Z', '2026-07-22T12:57:13.259Z')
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
  updated_at = excluded.updated_at;

INSERT INTO products (id, name, slug, category, description, image_url, price, weight_options, stock, is_featured, is_active, created_at, updated_at)
VALUES ('9a06ddc7-2113-4253-aa4b-9f036027bdb0', 'Navratan Mix', 'navratan-mix', 'Mixture', 'A royal nine-ingredient namkeen mixture with nuts and dry fruits.', 'https://placehold.co/600x450/f05e02/ffffff?text=Navratan%20Mix', 140, '["200g","500g","1kg"]', 50, 1, 1, '2026-07-22T12:57:13.259Z', '2026-07-22T12:57:13.259Z')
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
  updated_at = excluded.updated_at;

INSERT INTO products (id, name, slug, category, description, image_url, price, weight_options, stock, is_featured, is_active, created_at, updated_at)
VALUES ('66787f0d-92ed-4ed2-9650-5a108335e176', 'Ratlami Sev', 'ratlami-sev', 'Sev', 'Famous Ratlami sev with a peppery, clove-forward kick.', 'https://placehold.co/600x450/f05e02/ffffff?text=Ratlami%20Sev', 120, '["200g","500g","1kg"]', 5, 0, 1, '2026-07-22T12:57:13.259Z', '2026-07-22T12:57:13.259Z')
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
  updated_at = excluded.updated_at;

INSERT INTO products (id, name, slug, category, description, image_url, price, weight_options, stock, is_featured, is_active, created_at, updated_at)
VALUES ('6fd118c5-7594-4fb5-8cae-53b01c0b9fd7', 'Peanut Masala', 'peanut-masala', 'Nuts', 'Crunchy coated masala peanuts, the perfect tea-time snack.', 'https://placehold.co/600x450/f05e02/ffffff?text=Peanut%20Masala', 80, '["200g","500g","1kg"]', 200, 0, 1, '2026-07-22T12:57:13.259Z', '2026-07-22T12:57:13.259Z')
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
  updated_at = excluded.updated_at;

INSERT INTO users (id, name, email, password_hash, role, created_at, updated_at)
VALUES ('fca9bb72-e33b-4202-8ac9-846dcb0ec06a', 'Namkeen 420 Admin', 'admin@namkeen420.com', '$2a$10$x0bQwjcocYS9svjCHOJOjuCdm/bTfgC4PjdEWOPQVS7rtpRhSYFHi', 'admin', '2026-07-22T12:57:13.259Z', '2026-07-22T12:57:13.259Z')
ON CONFLICT(email) DO UPDATE SET
  name = excluded.name,
  password_hash = excluded.password_hash,
  updated_at = excluded.updated_at;
