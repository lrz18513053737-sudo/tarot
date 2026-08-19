import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "月隐塔罗｜在象征中遇见自己",
  description:
    "完整的 78 张 Rider–Waite–Smith 塔罗牌库、智能问题校验、多种牌阵与 AI 综合解读。",
  keywords: ["塔罗", "塔罗占卜", "塔罗牌库", "Rider Waite", "AI 解读"]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
