import "./globals.css";
import type { Metadata } from "next";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "Kaden Ritzer | ECE Portfolio",
  description: "Systems engineering and local AI architecture.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-lab-amber/30 selection:text-lab-amber">
        {/* Global Navigation */}
        <Navbar />
        
        {/* The Page Content */}
        {children}
        
        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}