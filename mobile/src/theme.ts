/**
 * Chatpat design system — ported from the claude.ai design export.
 *
 * The design layers a warm "Chatpat" brand palette over a base UI kit:
 *   brand brown (headers / dark buttons), yellow (primary CTA), cream page bg,
 *   WhatsApp green, plus success / danger / info accents.
 */

export const colors = {
  // Brand
  brand: "#4E2B1A", // deep brown — dark headers, dark buttons
  brandInk: "#2A1B10", // near-black brown — primary text
  yellow: "#FFB900", // primary CTA / accents
  yellowPress: "#DD9F00",
  yellowSoft: "#FFEACB", // light melon — soft yellow surfaces
  melon: "#FFC864",

  // WhatsApp
  whatsapp: "#25D366",
  whatsappInk: "#0D6B34",

  // Surfaces
  bg: "#FBF1E2", // cream page background
  surface: "#FFFFFF",
  surfaceAlt: "#FAF9F7",
  surfaceCream: "#FFF7EA",

  // Text
  text: "#2A1B10",
  textMuted: "#787664",
  textFaint: "#9A8367",
  onBrand: "#FFFFFF",

  // Borders
  border: "#EFE0CB",
  borderStrong: "#CAC4B7",

  // Status
  success: "#1B6E33",
  successBg: "#E7F8EC",
  danger: "#D83A2C",
  dangerBg: "#FDECEA",
  info: "#C2410C", // burnt orange
  star: "#F0AE00",

  // Utility
  scrim: "rgba(42, 27, 16, 0.55)",
  overlay: "rgba(42, 27, 16, 0.06)",
} as const;

/** Font family keys — must match the keys registered via useFonts() in _layout. */
export const fonts = {
  display: "Jost_700Bold", // headings
  displayHeavy: "Jost_800ExtraBold",
  displaySemi: "Jost_600SemiBold",
  body: "Poppins_400Regular",
  medium: "Poppins_500Medium",
  semibold: "Poppins_600SemiBold",
  bold: "Poppins_700Bold",
} as const;

/** Type scale (px), tuned for a 375px mobile-first layout. */
export const type = {
  display: 30,
  h1: 24,
  h2: 20,
  h3: 18,
  h4: 16,
  body: 14,
  sm: 13,
  xs: 11,
} as const;

export const radius = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 999,
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;

export const shadow = {
  sm: {
    shadowColor: "#4E2B1A",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  md: {
    shadowColor: "#4E2B1A",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
} as const;

// ── Legacy aliases (kept so nothing breaks during the migration) ──
export const BRAND = colors.brand;
export const BG = colors.bg;
export const TEXT = colors.text;
export const MUTED = colors.textMuted;
export const BORDER = colors.border;
export const SURFACE = colors.surface;
