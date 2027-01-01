import type { Metadata } from "next";
import { Archivo, Cormorant_Garamond, Oswald } from "next/font/google";
import "./globals.css";

// Self-hosted, subsetted fonts with display:swap — no render-blocking
// Google Fonts request, no layout shift.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Already Built for Your Yard — Equipment Rental Systems",
  description:
    "We looked at your yard, found the gap, and already built the fix. See it working with your name, your machines, your rates.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${cormorant.variable} ${oswald.variable}`}>
      <body>{children}</body>
    </html>
  );
}
