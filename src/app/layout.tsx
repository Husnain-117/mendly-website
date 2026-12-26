import { Suspense } from "react";
import FirstTimeLoader from "@/components/ui/FirstTimeLoader";
import MendlyMotion from "@/components/motion/MendlyMotion";
import InnerPageShell from "@/components/ui/InnerPageShell";
import ScrollProgressBar from "@/components/motion/ScrollProgressBar";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import FinalCTA from "@/components/layout/FinalCTA";
import Footer from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://getmendlyai.com"),
  title: "Mendly | Research-First Outbound & AI Growth Systems",
  description:
    "We find your biggest bottleneck and mend it with AI. Serving businesses across Saudi Arabia, UAE, the Middle East, and the UK.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${sourceSerif.variable}`}>
      <body className="antialiased">
        <SmoothScrollProvider>
          <FirstTimeLoader />
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <Suspense fallback={null}>
         <MendlyMotion />
       </Suspense>
          <Suspense fallback={<main className="min-h-screen">{children}</main>}>
            <InnerPageShell>{children}</InnerPageShell>
          </Suspense>
          <Suspense fallback={null}>
            <FinalCTA />
          </Suspense>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}