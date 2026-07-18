import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tech Stack",
  description:
    "Discover the tech stack, languages, tools, libraries, and databases Harmin Kalathiya works with, including React, Next.js, TypeScript, Node.js, and MongoDB.",
};

export default function TechStackLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
