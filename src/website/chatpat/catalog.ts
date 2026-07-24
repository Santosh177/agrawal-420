import { toCatalogProduct, type CatalogProduct, type ProductSeed } from "@/website/chatpat/model";

// Real product photos (Chatpat / Agrawal's 420 range) hosted on R2.
const IMG = {
  aloo: "https://pub-d9786c30b6bb4408b974dfd3ca6a9749.r2.dev/products/d766912f-36ea-408f-910b-b959e0f2ce5e.jpeg",
  khatta: "https://pub-d9786c30b6bb4408b974dfd3ca6a9749.r2.dev/products/9e831a9f-4dc3-4233-9d6e-8cebfc394fa7.jpeg",
  masalaSev: "https://pub-d9786c30b6bb4408b974dfd3ca6a9749.r2.dev/products/5898cb5c-3f1a-438d-ac6b-86e72bbd7598.jpeg",
  moong: "https://pub-d9786c30b6bb4408b974dfd3ca6a9749.r2.dev/products/21aced79-393d-4058-b224-2909a89d57b9.jpeg",
  navratan: "https://pub-d9786c30b6bb4408b974dfd3ca6a9749.r2.dev/products/c3c2a7bd-0ebe-425c-8255-bdec54fb7cbf.png",
  ratlami: "https://pub-d9786c30b6bb4408b974dfd3ca6a9749.r2.dev/products/e4302542-421f-4fcc-934e-5f7ab1d39ffe.jpeg",
};
const ph = (text: string, bg = "4E2B1A", fg = "FFB900") =>
  `https://placehold.co/600x450/${bg}/${fg}?text=${encodeURIComponent(text)}`;

const W = ["200g", "500g", "1kg"];

const SEEDS: ProductSeed[] = [
  // ── Namkeen (real photos) ──
  { id: "aloo-bhujia", name: "Aloo Bhujia", slug: "aloo-bhujia", category: "namkeen", description: "Classic spicy potato bhujia with a crisp bite and bold masala flavour.", imageUrl: IMG.aloo, price: 90, weightOptions: W, stock: 120, isFeatured: true },
  { id: "khatta-meetha", name: "Khatta Meetha", slug: "khatta-meetha", category: "namkeen", description: "The perfect sweet-and-sour mix of sev, boondi and crunchy bits.", imageUrl: IMG.khatta, price: 110, weightOptions: W, stock: 90, isFeatured: true },
  { id: "masala-sev", name: "Masala Sev", slug: "masala-sev", category: "namkeen", description: "Fine gram-flour sev tossed in a fiery house masala.", imageUrl: IMG.masalaSev, price: 85, weightOptions: W, stock: 150, isFeatured: true },
  { id: "moong-dal", name: "Moong Dal", slug: "moong-dal", category: "namkeen", description: "Lightly salted, deep-fried split moong — a namkeen classic.", imageUrl: IMG.moong, price: 95, weightOptions: W, stock: 110, isFeatured: true },
  { id: "navratan-mix", name: "Navratan Mix", slug: "navratan-mix", category: "namkeen", description: "A royal nine-ingredient mixture with nuts, sev and raisins.", imageUrl: IMG.navratan, price: 140, weightOptions: W, stock: 70, isFeatured: true },
  { id: "ratlami-sev", name: "Ratlami Sev", slug: "ratlami-sev", category: "namkeen", description: "Thick, peppery sev from Ratlam with a signature clove kick.", imageUrl: IMG.ratlami, price: 120, weightOptions: W, stock: 80, isFeatured: false },
  { id: "chana-jor-garam", name: "Chana Jor Garam", slug: "chana-jor-garam", category: "namkeen", description: "Flattened, spiced Bengal gram — tangy, crunchy and moreish.", imageUrl: IMG.khatta, price: 100, weightOptions: W, stock: 60, isFeatured: false },
  { id: "peanut-masala", name: "Peanut Masala", slug: "peanut-masala", category: "namkeen", description: "Crunchy coated peanuts in a zesty chatpata masala.", imageUrl: IMG.aloo, price: 80, weightOptions: W, stock: 130, isFeatured: false },
  { id: "bikaneri-bhujia", name: "Bikaneri Bhujia", slug: "bikaneri-bhujia", category: "namkeen", description: "Authentic thin bhujia from Bikaner, made with moth dal.", imageUrl: IMG.masalaSev, price: 105, weightOptions: W, stock: 95, isFeatured: false },
  { id: "falahari-chivda", name: "Falahari Chivda", slug: "falahari-chivda", category: "namkeen", description: "Light, fasting-friendly chivda with potato sticks and peanuts.", imageUrl: IMG.moong, price: 130, weightOptions: W, stock: 50, isFeatured: false },

  // ── Biscuits ──
  { id: "glucose-biscuits", name: "Glucose Biscuits", slug: "glucose-biscuits", category: "biscuits", description: "Everyday glucose biscuits — light, crisp and tea-time ready.", imageUrl: ph("Glucose Biscuits"), price: 25, weightOptions: ["100g", "300g", "800g"], stock: 200, isFeatured: true },
  { id: "cream-biscuits", name: "Elaichi Cream Biscuits", slug: "cream-biscuits", category: "biscuits", description: "Cardamom cream sandwiched between crunchy biscuits.", imageUrl: ph("Cream Biscuits"), price: 40, weightOptions: ["150g", "400g"], stock: 140, isFeatured: false },
  { id: "marie-biscuits", name: "Marie Gold", slug: "marie-biscuits", category: "biscuits", description: "Classic light Marie biscuits, perfect with chai.", imageUrl: ph("Marie Gold"), price: 30, weightOptions: ["120g", "300g"], stock: 160, isFeatured: false },

  // ── Chips ──
  { id: "potato-wafers", name: "Salted Potato Wafers", slug: "potato-wafers", category: "chips", description: "Thin, crunchy salted wafers fried to a golden crisp.", imageUrl: ph("Potato Wafers", "C2410C"), price: 20, weightOptions: ["30g", "150g"], stock: 220, isFeatured: true },
  { id: "masala-chips", name: "Masala Chips", slug: "masala-chips", category: "chips", description: "Wafer-thin chips dusted with tangy chatpata masala.", imageUrl: ph("Masala Chips", "C2410C"), price: 20, weightOptions: ["30g", "150g"], stock: 210, isFeatured: false },

  // ── Papad ──
  { id: "urad-papad", name: "Urad Papad", slug: "urad-papad", category: "papad", description: "Traditional sun-dried urad papad with cracked pepper.", imageUrl: ph("Urad Papad", "1B6E33"), price: 60, weightOptions: ["200g", "500g"], stock: 100, isFeatured: false },
  { id: "moong-papad", name: "Moong Papad", slug: "moong-papad", category: "papad", description: "Light moong papad that puffs up beautifully on roasting.", imageUrl: ph("Moong Papad", "1B6E33"), price: 65, weightOptions: ["200g", "500g"], stock: 90, isFeatured: false },

  // ── Toffee ──
  { id: "mango-candy", name: "Mango Bite Candy", slug: "mango-candy", category: "toffee", description: "Tangy mango-flavoured hard candy — a wholesale counter favourite.", imageUrl: ph("Mango Candy", "DD9F00", "4E2B1A"), price: 1, weightOptions: ["pc"], stock: 500, isFeatured: false },
  { id: "eclairs", name: "Chocolate Éclairs", slug: "eclairs", category: "toffee", description: "Chewy caramel toffee with a molten chocolate centre.", imageUrl: ph("Chocolate Eclairs", "DD9F00", "4E2B1A"), price: 2, weightOptions: ["pc"], stock: 500, isFeatured: false },

  // ── Rusk ──
  { id: "elaichi-rusk", name: "Elaichi Rusk", slug: "elaichi-rusk", category: "rusk", description: "Twice-baked cardamom rusk — crunchy and lightly sweet.", imageUrl: ph("Elaichi Rusk", "9A5B00"), price: 45, weightOptions: ["300g", "600g"], stock: 120, isFeatured: false },
];

/** The full hardcoded catalog, derived once at module load. */
export const CATALOG: CatalogProduct[] = SEEDS.map(toCatalogProduct);

export function getProduct(id: string): CatalogProduct | undefined {
  return CATALOG.find((p) => p.id === id || p.slug === id);
}

export function productsInCategory(category: string): CatalogProduct[] {
  return CATALOG.filter((p) => p.category.toLowerCase() === category.toLowerCase());
}

export function searchProducts(term: string): CatalogProduct[] {
  const t = term.trim().toLowerCase();
  if (!t) return [];
  return CATALOG.filter(
    (p) =>
      p.name.toLowerCase().includes(t) ||
      p.brand.toLowerCase().includes(t) ||
      p.category.toLowerCase().includes(t) ||
      p.subcategory.toLowerCase().includes(t)
  );
}
