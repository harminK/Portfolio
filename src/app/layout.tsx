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

// Global SEO Metadata configurations using the Next.js Metadata API
export const metadata: Metadata = {
  metadataBase: new URL("https://harmin-kalathiya.vercel.app"),
  title: {
    template: "%s | Harmin Kalathiya",
    default: "Harmin Kalathiya — Full Stack Developer (MERN & Next.js)",
  },
  description:
    "Results-driven Full Stack Developer building fast, scalable web applications with React, Next.js, Node.js, and modern databases — based in Surat, Gujarat.",
  keywords: [
    "Harmin Kalathiya",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Web Developer Surat",
    "Web Developer Gujarat",
  ],
  authors: [{ name: "Harmin Kalathiya" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Harmin Kalathiya — Full Stack Developer (MERN & Next.js)",
    description:
      "Results-driven Full Stack Developer building fast, scalable web applications with React, Next.js, Node.js, and modern databases — based in Surat, Gujarat.",
    url: "https://harmin-kalathiya.vercel.app",
    siteName: "Harmin Kalathiya Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Harmin Kalathiya — Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harmin Kalathiya — Full Stack Developer (MERN & Next.js)",
    description:
      "Results-driven Full Stack Developer building fast, scalable web applications with React, Next.js, Node.js, and modern databases — based in Surat, Gujarat.",
    images: ["/images/og-image.png"],
  },
};

// Structured Person Data Schema
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Harmin Kalathiya",
  jobTitle: "Full Stack Developer",
  url: "https://harmin-kalathiya.vercel.app",
  sameAs: [
    "https://github.com/harminK",
    "https://www.linkedin.com/in/harmin-kalathiya-03058a297",
    "https://www.instagram.com/mr._h.k_?igsh=NWJ4YmhicnN1Y21s",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "TypeScript",
    "Redis",
    "Prisma",
    "REST APIs",
    "Socket.io",
    "Tailwind CSS",
  ],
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground flex flex-col font-sans selection:bg-primary/30 selection:text-foreground">
        <Providers>
          <Navbar />
          <div className="flex-grow pt-20">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
