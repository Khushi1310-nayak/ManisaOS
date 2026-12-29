import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { EditorialCursor } from "@/components/editorial-cursor";
import { ScrollProgress } from "@/components/scroll-progress";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manisa Nayak — Full-Stack & AI Product Builder",
  description:
    "Manisa Nayak builds thoughtful full-stack and AI products — from ContriTrack and STYLA to PulseMark. Selected work, experience, and contact.",
  openGraph: {
    title: "Manisa Nayak — Full-Stack & AI Product Builder",
    description: "Selected work, experience, and contact.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ScrollProgress />
        <EditorialCursor />
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
