import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Tavola Italian Kitchen | Authentic Italian Dining",
  description:
    "Experience authentic Italian cuisine at La Tavola Italian Kitchen. From handmade pasta to wood-fired pizza, every dish tells a story of tradition, passion, and the finest ingredients from Italy.",
  keywords: [
    "Italian restaurant",
    "Italian kitchen",
    "pasta",
    "pizza",
    "fine dining",
    "La Tavola",
  ],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased font-sans`}
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
