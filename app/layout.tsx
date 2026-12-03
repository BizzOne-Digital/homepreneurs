import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ReferralTracker from "@/components/ReferralTracker";

export const metadata: Metadata = {
  title: "HOMEpreneurs™ — Invest In A Business. Not A Building.",
  description: "The anti-franchise business ownership ecosystem. Own territory, build recurring revenue, and run a proven home-based business without the overhead of traditional franchising.",
  keywords: "franchise alternative, home business opportunity, low cost franchise, business licensing, homepreneur",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ScrollReveal />
        <ReferralTracker />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
