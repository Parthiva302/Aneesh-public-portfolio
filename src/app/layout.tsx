import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "B. Parthiva Aneesh | AI Engineer & Full Stack Developer",
  description: "Portfolio of B. Parthiva Aneesh - Student at SRM University AP, AI Engineer, Full Stack Developer, and Future Founder. Specializing in LLMs, RAG, and AI Agents.",
  authors: [{ name: "B. Parthiva Aneesh" }],
  keywords: ["AI Engineer", "Full Stack Developer", "NextStep AI", "SRM University AP", "B.Tech CSE", "Portfolio", "Parthiva Aneesh"],
  openGraph: {
    title: "B. Parthiva Aneesh | AI Engineer & Full Stack Developer",
    description: "Building intelligent AI-powered products that solve real-world problems.",
    url: "https://parthiva-aneesh.vercel.app",
    siteName: "B. Parthiva Aneesh Portfolio",
    images: [
      {
        url: "/portrait.jpg",
        width: 800,
        height: 800,
        alt: "B. Parthiva Aneesh - AI Engineer",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} font-sans bg-background text-text antialiased`}
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
