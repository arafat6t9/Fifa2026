import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FIFA World Cup 2026 Portal by Arafat",
  description:
    "Developed by Arafat Chowdhury using Next.js and Tailwind CSS. Features live scores, fixtures, standings, results, match analytics, and integrated TV streaming channels for the FIFA World Cup 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-[#07132c] min-h-screen flex flex-col">
        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}