import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";
import EasterEggs from "@/components/ui/easter-eggs";
import ScrollJourney from "@/components/ui/scroll-journey";
import Narrator from "@/components/ui/narrator";
import Cursor from "@/components/ui/cursor";
import Soundscape from "@/components/ui/soundscape";
import Atmosphere from "@/components/ui/atmosphere";
import { RecruiterMode } from "@/components/sections/recruiter-mode";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GLIMPSE | A Cinematic Frontend Experience",
  description: "This is not a portfolio. It is a glimpse of potential.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white selection:bg-white/20`}
      >
        <SmoothScroll>
          {children}
          <EasterEggs />
          <ScrollJourney />
          <Narrator />
          <Cursor />
          <Soundscape />
          <Atmosphere />
          <RecruiterMode />
        </SmoothScroll>
      </body>

    </html>
  );
}
