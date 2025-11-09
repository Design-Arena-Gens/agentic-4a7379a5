import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Laporan 30 Halaman: 5 Produk Potensial Ekspor Kabupaten Banyuwangi",
  description:
    "Analisis komprehensif dalam Bahasa Indonesia mencakup HS code, dokumen ekspor, perizinan, negara tujuan, dan model bisnis untuk 5 produk unggulan Banyuwangi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-zinc-900`}
      >
        {children}
      </body>
    </html>
  );
}
