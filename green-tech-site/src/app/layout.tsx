/* ============================================
   Root Layout - Green Tech Website
   Wraps all pages with Navbar, Footer, and font config
   ============================================ */
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* Load Poppins font with multiple weights for design flexibility */
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

/* Site-wide metadata for SEO and browser tab */
export const metadata: Metadata = {
  title: "Green Tech – Sustainable Technology Solutions",
  description:
    "Green Tech helps you build sustainable, energy-efficient tech projects. From Green Data Centres to full-stack development, we guide your ideas to reality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased font-sans`}>
        {/* Fixed navigation bar at the top of every page */}
        <Navbar />
        {/* Main content area – each page renders here */}
        <main>{children}</main>
        {/* Footer with contact info and social links */}
        <Footer />
      </body>
    </html>
  );
}
