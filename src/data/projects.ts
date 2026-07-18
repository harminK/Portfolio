import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "rushguard",
    title: "RushGuard - Intelligent Traffic Control",
    description: "A highly scalable queue-based virtual waiting room and traffic control system built for high-concurrency ticket platforms.",
    longDescription: "RushGuard is an intelligent virtual waiting room system designed to manage extreme traffic spikes on web systems. Drawing inspiration from modern high-demand ticketing platforms, it intercepts incoming requests, coordinates a queue structure, and implements active bot defense and load balancing metrics.",
    category: "Full Stack",
    tags: ["Next.js", "Node.js", "Redis", "Upstash Redis", "TypeScript"],
    image: "SmartTrafficControlWaitingRoomSystem.png",
    githubUrl: "https://github.com/harminK/SmartTrafficControlWaitingRoomSystem_Client",
    liveUrl: "https://github.com/harminK/SmartTrafficControlWaitingRoomSystem_Client",
    features: [
      "Scalable queue-based virtual waiting room architecture dynamically buffering active requests.",
      "Custom rate limiting, active bot detection, and temporary IP banning rules.",
      "Custom load balancing and circuit breaker implementations preventing server crashes.",
      "Admin monitoring dashboard displaying live traffic, active queue sizes, and server nodes health."
    ],
    techStack: ["Next.js 14 App Router", "Node.js", "Redis", "Upstash Redis", "TypeScript", "Tailwind CSS", "Recharts"]
  },
  {
    id: "spendwithme",
    title: "SpendWithMe - Expense Tracker",
    description: "A full-stack expense management and budget-splitting platform serving 100+ active users with PDF reports.",
    longDescription: "SpendWithMe is a robust, full-stack financial planner allowing individuals and groups to log expenditures, establish monthly budget caps, split shared bills, and export detailed analytical PDF reports. Highly optimized database indexes ensure scalable performance.",
    category: "Full Stack",
    tags: ["MongoDB", "Express", "React", "Node.js", "Redux", "Tailwind"],
    image: "spendwithme.png",
    githubUrl: "https://github.com/SpendWithMe03/SpendWithMe_Server",
    liveUrl: "https://spendwithme.vercel.app",
    features: [
      "Full-stack expense tracking with custom categories and budget capping capabilities.",
      "Group budget-splitting mechanics with simple ledger balances settlement.",
      "PDF export functionality for monthly summaries and statement audit logs.",
      "Optimized APIs and database indexes for fast query speeds and scalable loads."
    ],
    techStack: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Mongoose", "Tailwind CSS", "jspdf"]
  },
  {
    id: "easychat",
    title: "Easy Chat - Messaging App",
    description: "A low-latency, real-time messaging application supporting private and group chat channels.",
    longDescription: "Easy Chat is a real-time messaging application designed with a focus on simplicity, responsiveness, and low latency. Utilizing Socket.io, it coordinates chat synchronization and online presence indicators within an intuitive dashboard layout.",
    category: "Full Stack",
    tags: ["MongoDB", "Express", "React", "Node.js", "Socket.io", "Redux", "Tailwind"],
    image: "easly.png",
    githubUrl: "https://github.com/harminK/Easy_Server",
    liveUrl: "https://easly.vercel.app",
    features: [
      "Real-time bidirectional message deliveries utilizing Socket.io events.",
      "Comprehensive auth and group chat creation / workspace coordination.",
      "Low-latency message routing engine backed by server thread optimizations.",
      "Secure MongoDB indexing patterns protecting user identities and chat histories."
    ],
    techStack: ["React.js", "Redux", "Socket.io-client", "Node.js", "Express.js", "MongoDB", "Mongoose", "Tailwind CSS"]
  }
];
