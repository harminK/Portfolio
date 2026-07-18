import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Harmin Kalathiya's personal projects portfolio: SpendWithMe (Expense Tracker), Easy Chat (Real-time Messaging), and RushGuard (Intelligent Traffic Control).",
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
