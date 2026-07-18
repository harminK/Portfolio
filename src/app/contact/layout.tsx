import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Harmin Kalathiya, a Full Stack MERN & Next.js Developer. Reach out for project collaborations, software opportunities, or general inquiries.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
