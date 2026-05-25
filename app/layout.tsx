import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// ✏️ 在这里修改网站标题和描述
export const metadata: Metadata = {
  title: "我的作品集 | Portfolio",
  description: "欢迎来到我的个人作品集网站",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
