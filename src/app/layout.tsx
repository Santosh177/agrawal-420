import type { Metadata } from "next";
import { Poppins, Jost } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Chatpat — B2B Wholesale Snacks",
    template: "%s | Chatpat",
  },
  description:
    "Chatpat wholesale snacks for retailers — namkeen, biscuits, papad, chips and more. Build a cart and order on WhatsApp.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  );
}
