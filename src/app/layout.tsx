import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUNIA | عینک‌های آفتابی و طبی",
  description: "فروشگاه فارسی عینک‌های آفتابی و طبی LUNIA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
