import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Harmin Kalathiya, a Full Stack MERN & Next.js Developer based in Surat, Gujarat. Details on MCA/BCA education, certifications, and development goals.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
