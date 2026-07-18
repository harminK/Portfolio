import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Harmin Kalathiya | Full Stack Developer Portfolio",
  description: "A clean, responsive personal portfolio for Harmin Kalathiya, demonstrating MCA education details and key Full Stack MERN/Next.js projects.",
  keywords: ["Full Stack Developer", "MERN Stack", "Next.js", "TypeScript", "Harmin Kalathiya"],
  openGraph: {
    title: "Harmin Kalathiya | Full Stack Developer Portfolio",
    description: "Explore Harmin Kalathiya's personal portfolio built with Next.js, TypeScript, and shadcn/ui.",
    url: "https://harmin-kalathiya.vercel.app",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground flex flex-col font-sans selection:bg-primary/30 selection:text-foreground">
        <Providers>
          <Navbar />
          <div className="flex-grow pt-20">
            {children}
          </div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
