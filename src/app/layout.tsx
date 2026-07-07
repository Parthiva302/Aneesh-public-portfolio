import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { CursorFollower } from "@/components/ui/CursorFollower";
import { CyberModeProvider } from "@/components/ui/CyberModeProvider";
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
        <CursorFollower />
        <div className="fixed inset-0 z-[-1] pointer-events-none opacity-[0.015] mix-blend-overlay bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]"></div>
        <LoadingScreen>
          <CyberModeProvider>
            <SmoothScroll />
            {children}
          </CyberModeProvider>
        </LoadingScreen>
      </body>
    </html>
  );
}
