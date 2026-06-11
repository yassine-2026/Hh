import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeMaster - تعلم البرمجة من الصفر",
  description: "أقوى منصة عربية لتعلم البرمجة بأكواد حقيقية وتفاعلية",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-950 text-slate-100 min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
