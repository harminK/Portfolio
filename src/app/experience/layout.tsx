import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Explore Harmin Kalathiya's professional history, internship milestones, and coding achievements. Review full-stack roles and real-time development specs.",
};

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
