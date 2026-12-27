import type { Metadata, Viewport } from "next";
import { DM_Sans, Oswald, Cormorant_Garamond } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolio.personal.name} — Cinematographer & Video Editor`,
  description: portfolio.hero.description,
  keywords: [
    "Darshan Shetty",
    "Cinematographer",
    "Video Editor",
    "Visual Storyteller",
    "Bengaluru",
    "Filmmaker",
    "Video Production",
  ],
  authors: [{ name: portfolio.personal.name }],
  openGraph: {
    title: `${portfolio.personal.name} — Cinematographer & Video Editor`,
    description: portfolio.hero.description,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${oswald.variable} ${cormorant.variable}`}
    >
      <body className="bg-[#101010] text-[#F0EEE9] antialiased selection:bg-[#B7A58A]/30 selection:text-[#F0EEE9]">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
