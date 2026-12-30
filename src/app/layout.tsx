import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadPopup from "@/components/LeadPopup";
import GnosisPreloader from "@/components/GnosisPreloader";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-marquee",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "GNOSIS Global — Strategic Advisory & International Partnerships",
  description:
    "GNOSIS Global partners with international universities, schools, colleges, and faculty to build innovation capacity, FDPs, R&D, and global academic alliances across 7 countries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#1E1B16]">
        <GnosisPreloader duration={2500} oncePerSession={false} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <LeadPopup />
      </body>
    </html>
  );
}
