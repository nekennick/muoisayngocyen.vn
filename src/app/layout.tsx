import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muối Sấy Ngọc Yến | Vua Muối Sấy - Hương Vị Tuyệt Hảo",
  description:
    "Muối Sấy Ngọc Yến - Vua Muối Sấy. Hương vị tuyệt hảo cho từng bữa ăn. Sản phẩm gia vị cao cấp từ Đồng Tháp, Việt Nam.",
  keywords: [
    "muối sấy",
    "ngọc yến",
    "gia vị",
    "muối chấm",
    "đồng tháp",
    "vua muối sấy",
  ],
  openGraph: {
    title: "Muối Sấy Ngọc Yến | Vua Muối Sấy",
    description: "Hương vị tuyệt hảo cho từng bữa ăn",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
