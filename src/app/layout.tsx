import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "THANAWARAN CO., LTD. · โรงน้ำแข็งธนวรันทร์",
  description: "ผลิตน้ำแข็งบริสุทธิ์คุณภาพสูง กว่าหนึ่งศตวรรษ | Pure ice since 1926",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
