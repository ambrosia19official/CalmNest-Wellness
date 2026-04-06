import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: {
    default: "CalmNest Wellness",
    template: "%s | CalmNest Wellness",
  },
  description:
    "A safe space for healing, growth, and inner peace. Explore therapy, meditation, and wellness coaching tailored to you.",
  keywords: ["wellness", "therapy", "meditation", "mental health", "coaching"],
  openGraph: {
    title: "CalmNest Wellness",
    description: "Your wellness journey starts here.",
    siteName: "CalmNest Wellness",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen flex flex-col bg-white text-stone-800 antialiased font-sans">
        <Navbar />

        <main className="flex-1 w-full">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
