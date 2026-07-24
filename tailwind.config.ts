import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/admin/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/website/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Chatpat design system (warm brown / cream / yellow)
        chatpat: {
          brand: "#4E2B1A", // deep brown — dark headers / buttons
          ink: "#2A1B10", // near-black brown text
          yellow: "#FFB900", // primary CTA
          yellowPress: "#DD9F00",
          yellowsoft: "#FFEACB",
          melon: "#FFC864",
          whatsapp: "#25D366",
          whatsappink: "#0D6B34",
          bg: "#FBF1E2", // cream page bg
          surface: "#FFFFFF",
          surfacealt: "#FAF9F7",
          cream: "#FFF7EA",
          muted: "#787664",
          faint: "#9A8367",
          border: "#EFE0CB",
          borderstrong: "#CAC4B7",
          success: "#1B6E33",
          successbg: "#E7F8EC",
          danger: "#D83A2C",
          info: "#C2410C", // burnt orange accent
          star: "#F0AE00",
        },
        brand: {
          50: "#fff8ed",
          100: "#ffefd3",
          200: "#ffdba5",
          300: "#ffc06d",
          400: "#ff9a33",
          500: "#ff7a0b",
          600: "#f05e02",
          700: "#c74506",
          800: "#9e370d",
          900: "#7f2f0e",
        },
        spice: {
          50: "#fef3f2",
          100: "#fee4e2",
          500: "#e23b2e",
          600: "#cf271e",
          700: "#ab1f18",
        },
        masala: {
          50: "#faf6f0",
          100: "#f2e8d8",
          700: "#6b4f2a",
          900: "#3d2c14",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "chatpat-md": "16px",
        "chatpat-lg": "24px",
        "chatpat-xl": "32px",
      },
      boxShadow: {
        chatpat: "0 8px 24px rgba(78,43,26,0.10)",
        "chatpat-sm": "0 2px 8px rgba(78,43,26,0.08)",
      },
      maxWidth: {
        chatpat: "1240px",
      },
    },
  },
  plugins: [],
};

export default config;
