import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Great_Vibes } from "next/font/google";
import PandaGuide from "@/components/PandaGuide";
import "./globals.css";

const headingFont = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const scriptFont = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Falling in Love ❤️ | Made for Disha",
  description:
    "A beautiful birthday experience filled with love, surprises and memories.",
};

export const viewport: Viewport = {
  themeColor: "#14060f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${headingFont.variable} ${bodyFont.variable} ${scriptFont.variable} antialiased`}
      >
        {children}
        <PandaGuide />
      </body>
    </html>
  );
}