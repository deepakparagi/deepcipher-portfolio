import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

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
  title: "Deepak Paragi — AI Engineer · DeepCipherAI",
  description:
    "Interactive 3D AI Engineering Laboratory & Developer Identity of Deepak Paragi — LLM Applications, RAG Systems, Machine Learning, FastAPI & Next.js.",
  keywords: [
    "Deepak Paragi",
    "DeepCipherAI",
    "AI Engineer",
    "GenAI",
    "LLM Applications",
    "RAG",
    "Three.js",
    "Python",
    "FastAPI",
    "Next.js",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#040508] text-[#e2e6f0] selection:bg-cyan-400/20 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
