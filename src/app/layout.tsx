import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Здесь когда-то был интернет.",
  description:
    "Цифровое надгробие открытому интернету. 1991 — 20??",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Здесь когда-то был интернет.",
    description: "1991 — 20??",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark">
      <body className={`${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
