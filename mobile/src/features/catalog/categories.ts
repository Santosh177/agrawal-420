import { colors } from "@/theme";

export interface CategoryMeta {
  slug: string; // lowercase, matches ProductDTO.category (case-insensitive)
  label: string;
  emoji: string;
  tint: string; // soft card background
  ink: string; // accent / text on tint
  blurb: string;
}

/** The 7 categories from the design. `emoji` stands in for the design's icons. */
export const CATEGORIES: CategoryMeta[] = [
  { slug: "namkeen", label: "Namkeen", emoji: "🥨", tint: "#FFEACB", ink: "#C2410C", blurb: "Crunchy bhujia, sev & mixtures" },
  { slug: "biscuits", label: "Biscuits", emoji: "🍪", tint: "#FFF0C7", ink: "#8A6500", blurb: "Glucose, cream & cookies" },
  { slug: "papad", label: "Papad", emoji: "🫓", tint: "#E7F8EC", ink: "#1B6E33", blurb: "Urad, moong & masala" },
  { slug: "chips", label: "Chips", emoji: "🥔", tint: "#D9F2F4", ink: "#0092A6", blurb: "Wafers & masala crisps" },
  { slug: "toffee", label: "Toffee", emoji: "🍬", tint: "#F1E2FF", ink: "#7A3FC0", blurb: "Candy, éclairs & lollipops" },
  { slug: "rusk", label: "Rusk", emoji: "🍞", tint: "#FBF1E2", ink: "#9A5B00", blurb: "Elaichi, suji & toast" },
  { slug: "combos", label: "Combos", emoji: "🎁", tint: "#FFE1E1", ink: "#D83A2C", blurb: "Mixed wholesale cases" },
];

const BY_SLUG = new Map(CATEGORIES.map((c) => [c.slug, c]));

export function categoryMeta(category: string): CategoryMeta {
  return (
    BY_SLUG.get(category.toLowerCase()) ?? {
      slug: category.toLowerCase(),
      label: category.charAt(0).toUpperCase() + category.slice(1),
      emoji: "🛒",
      tint: colors.yellowSoft,
      ink: colors.info,
      blurb: "Wholesale snacks",
    }
  );
}
