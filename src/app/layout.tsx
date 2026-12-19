import type { Metadata } from "next";
import { DM_Sans, Figtree, Geist, Urbanist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["400", "500", "600", "700"],
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Creators.app",
  description: "Creator platform for exclusive content, bookings, and personalized websites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${figtree.variable} ${dmSans.variable} ${urbanist.variable}`}
    >
      <body className="min-h-screen bg-[var(--surface-raised)] text-[var(--text-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}
