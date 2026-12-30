import type { Metadata } from "next";
import { Overpass_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const overpassMono = Overpass_Mono({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-overpass-mono",
  display: "swap",
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "LaporKota — Pelaporan Fasilitas Publik Bandar Lampung",
    template: "%s | LaporKota",
  },
  description:
    "Platform pelaporan dan pemantauan kerusakan jalan, lampu jalan, drainase, dan fasilitas umum di Bandar Lampung dengan kode pelacakan unik.",
  openGraph: {
    title: "LaporKota — Pelaporan Fasilitas Publik Bandar Lampung",
    description:
      "Laporkan kerusakan fasilitas publik dengan titik koordinat lokasi dan pantau perkembangannya secara transparan.",
    locale: "id_ID",
    type: "website",
    siteName: "LaporKota",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} ${overpassMono.variable}`}>
      <body className="min-h-screen bg-permukaan text-aspal antialiased">{children}</body>
    </html>
  );
}
