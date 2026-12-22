import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deepak Paragi — AI Engineer & Full-Stack Systems Lab",
  description:
    "Interactive AI engineering portfolio & developer command centre of Deepak Paragi (DeepCipherAI) — LLM applications, RAG systems, FastAPI, and Next.js.",
  keywords: [
    "Deepak Paragi",
    "AI Engineer",
    "GenAI Engineer",
    "LLM Applications",
    "RAG",
    "Python",
    "FastAPI",
    "Next.js",
    "DeepCipherAI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="font-sans antialiased bg-[#05070b] text-slate-100 selection:bg-[#00ff9d]/20 selection:text-[#00ff9d]">
        {children}
      </body>
    </html>
  );
}
