import { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "exp-intern",
    role: "Full Stack Developer Intern",
    company: "CypherChain Infotech",
    period: "Jan 2025 - June 2025",
    description: [
      "Assisted in constructing high-performance server structures and frontend components.",
      "Wrote structured data schemas and optimized slow MongoDB query filters.",
      "Contributed to code reviews, API documentation, and system deployment testing."
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "TypeScript", "Git"],
    type: "Internship"
  },
  {
    id: "exp-freelance",
    role: "Freelance Web Developer",
    company: "Local Clients",
    period: "2024 - Present",
    description: [
      "Delivered custom web software and landing pages for real-world client initiatives.",
      "Integrated payments, custom forms, and client dashboard panels.",
      "Ensured mobile responsiveness and optimized static assets to hit fast Lighthouse metrics."
    ],
    techStack: ["React.js", "Tailwind CSS", "HTML5", "CSS3", "JavaScript", "Postman"],
    type: "Freelance"
  }
];
