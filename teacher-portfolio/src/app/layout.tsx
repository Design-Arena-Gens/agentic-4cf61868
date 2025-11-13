import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  title: "Alex Morgan | Teacher Portfolio",
  description:
    "Discover the teaching philosophy, classroom experience, and student success stories of Alex Morgan, an award-winning English teacher.",
  openGraph: {
    title: "Alex Morgan | Teacher Portfolio",
    description:
      "Discover the teaching philosophy, classroom experience, and student success stories of Alex Morgan, an award-winning English teacher.",
    type: "website",
    url: "https://agentic-4cf61868.vercel.app",
    locale: "en_US"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
