import type { Metadata } from "next";
import { I18nProvider } from "@/components/i18n-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "Personal Digital Greenhouse — Vibe Coding Collection",
  description:
    "一个用来接住零散思绪、温柔校准状态的本地优先数字栖息地。不追求绝对的生产力，只为了让未来的自己，能温柔地接住过去的每一次闪光与停顿。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
