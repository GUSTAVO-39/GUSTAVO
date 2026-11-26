// Built from profile/master-profile.md — keep the two in sync.

export type Side = {
  id: string;
  name: string;
  tone: "blue" | "indigo" | "violet";
  years: string;
  line: string;
  points: string[];
  proof: string[];
};

export const person = {
  name: "Amjed Ashraf",
  headline: "Cyber Security Engineer, Full-Stack Developer, and AI & Creative Technologist",
  location: "Mosul, Iraq",
  intro:
    "I secure systems, build the software that runs a business, and design what people see. AI and automation do the heavy lifting in between.",
  email: "cicbr25@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/amjed-ashraf-783178310",
    github: "https://github.com/GUSTAVO-39",
    instagram: "https://www.instagram.com/ac_d7_",
  },
};

export type Project = {
  name: string;
  kind: string;
  status?: "In development";
  tone: "blue" | "indigo" | "violet";
  summary: string;
  highlights: string[];
  stack: string[];
  category: "Security" | "Full stack" | "AI";
  about: string;
  link?: string;
};

export const featured: Project[] = [
  {
    name: "ADAM Store",
    category: "Full stack",
    about:
      "ADAM Store is a complete cosmetics shop: customers browse and order, while managers and super admins run products, stock, and orders from their own panel. Product data can be imported straight from supplier PDF or JSON files, and every import is dry-run checked against its source before it goes live.",
    kind: "Cosmetics e-commerce platform",
    status: "In development",
    tone: "blue",
    summary:
      "A full online store for a cosmetics brand, with separate views for customers, managers, and super admins.",
    highlights: [
      "Email and Google sign-in",
      "Admin panel for products, stock, and the full order lifecycle",
      "English and Arabic (right-to-left), dark and light mode",
      "AI-assisted product import, checked against the source before going live",
    ],
    stack: ["React", "TypeScript", "Convex", "Google OAuth"],
  },
  {
    name: "WIV",
    category: "Full stack",
    about:
      "WIV is a cloud system that runs a beauty center from one place. Owners and staff handle branches, customers, appointments, treatment records, sales, payments, cashier closing, and reports. Clerk handles sign-in and Convex stores the data and enforces who can see and do what. It is being tested with real workflows before daily use.",
    kind: "Cloud system for beauty centers",
    status: "In development",
    tone: "indigo",
    summary:
      "Runs a beauty center from one place: branches, customers, appointments, treatment records, sales, and cashier closing.",
    highlights: [
      "Built from real day-to-day beauty center operations",
      "Payments, cashier closing, and reports",
      "Staff roles and permissions enforced on the server",
      "Clinic and pharmacy editions planned",
    ],
    stack: ["React", "TypeScript", "Convex", "Clerk"],
  },
  {
    name: "Honey Chain",
    category: "Security",
    about:
      "Honey Chain is the new generation of HoneyBlock (SecureMed). It protects hospital networks in three layers: a private Hyperledger Fabric blockchain that makes medical records tamper-proof, honeypots that lure attackers away and record what they do, and AI models that find and help patch weak spots in real time.",
    kind: "Hospital security system",
    status: "In development",
    tone: "violet",
    summary:
      "Protects hospital networks by combining a private blockchain, honeypots that trap attackers, and AI that finds weak spots.",
    highlights: [
      "Tamper-proof logging of medical data on Hyperledger Fabric",
      "Honeypots record attacker behavior before it reaches real systems",
      "AI-driven vulnerability detection and patching",
    ],
    stack: ["Hyperledger Fabric", "Node.js", "Go", "React", "Python"],
  },
  {
    name: "NTU Exam System",
    category: "Full stack",
    about:
      "A platform built for Northern Technical University students and staff to manage exams and homework in one place, from creating an assessment to tracking progress and grading it automatically.",
    kind: "Exam and homework platform",
    tone: "blue",
    summary: "Lets university staff create exams and homework, track student progress, and grade automatically.",
    highlights: ["Exam and homework management", "Progress tracking", "Automatic grading"],
    stack: ["PHP", "MySQL", "JavaScript"],
  },
];

export const more: Project[] = [
  {
    name: "AEGIS",
    category: "Security",
    about:
      "AEGIS is a full-stack security scanning dashboard. You sign in with two-factor authentication, add a target, and start a scan. AEGIS orchestrates five scanners inside Docker, parses every result into one database, asks Gemini AI to explain each finding, and streams live progress to your browser over WebSockets.",
    kind: "Vulnerability scanning dashboard",
    tone: "blue",
    summary:
      "Add a target and AEGIS runs five security scanners in Docker, saves every finding, explains it with AI, and streams progress live.",
    highlights: ["Runs Nmap, Nuclei, OWASP ZAP, Wapiti, and testssl in Docker", "Parses every scanner into one vulnerability database", "AI explanation for each finding with Gemini", "Live scan progress over WebSockets", "Sign-in with two-factor authentication"],
    stack: ["Next.js", "Django", "Celery", "Docker", "Gemini"],
  },
  {
    name: "LingoLink",
    category: "AI",
    about:
      "LingoLink turns plain English into a running network. Describe a topology like two routers and a switch, Gemini turns it into a structured plan, and the app builds and wires the lab in the GNS3 emulator automatically. Built as a team project with an Electron desktop app and a Python engine.",
    kind: "AI network lab generator",
    tone: "violet",
    summary:
      "Describe a network in plain English, like two routers and a switch, and the AI builds and wires it in the GNS3 emulator.",
    highlights: ["Plain-English network descriptions", "Gemini turns text into a structured lab plan", "Builds nodes and links in GNS3 automatically", "Electron desktop app with a Python engine"],
    stack: ["Electron", "Python", "Gemini", "GNS3"],
  },
  {
    name: "CUNEI",
    category: "AI",
    about:
      "CUNEI is the digital guardian of Nineveh: an AI tourism guide for Mosul. Point your camera at a landmark to identify it, get a trip plan built around your budget and time with costs in IQD, and explore more than 1,000 places in English or Arabic.",
    kind: "AI tourism guide for Mosul",
    tone: "indigo",
    summary:
      "Point your camera at a landmark to identify it, then plan a trip around your budget across 1,000+ places.",
    highlights: ["Camera landmark recognition with Gemini", "Budget and time-based trip planning", "1,000+ places in Mosul", "English and Arabic, dark mode"],
    stack: ["Next.js", "Gemini", "Tailwind"],
    link: "https://cunei.vercel.app",
  },
];

export type Job = { role: string; org: string; years: string; tone: "blue" | "indigo" | "violet"; points: string[] };

export const experience: Job[] = [
  {
    role: "System Manager & Beauty Center Manager",
    org: "CLINICA Medical Group",
    years: "3 years, current",
    tone: "indigo",
    points: [
      "Run the group's systems for sales, accounting, and records, keeping data accurate every day",
      "Manage beauty center operations: staff, bookings, product stock, client service, and orders",
      "Working knowledge of cosmetic products, aesthetic devices, injectables, and treatments",
      "Lead social media: campaign ideas, promotional videos, and offers",
      "Turned clinic workflows into WIV, a cloud system for beauty centers",
    ],
  },
  {
    role: "Security Engineer & Full-Stack Developer",
    org: "Independent",
    years: "3+ years, current",
    tone: "blue",
    points: [
      "Penetration testing and vulnerability assessments on web applications",
      "Secure full-stack apps, from sign-in and roles to data integrity",
      "Finalist, Iraq's Second National Cybersecurity Competition (CTF), 2025",
      "Daily development with AI coding agents, reviewed and tested by hand",
    ],
  },
  {
    role: "Designer & Content Creator",
    org: "Independent",
    years: "2–3 years, current",
    tone: "violet",
    points: [
      "Cinematic product visuals for cosmetic and medical brands",
      "Reels, stories, and promotions that grew accounts without paid ads",
      "AI image and video generation for faster campaign assets",
    ],
  },
];

export type Certificate = { name: string; issuer: string; date: string; image: string; tone: "blue" | "indigo" | "violet"; note?: string };

export const certificates: Certificate[] = [
  { name: "eJPT, Junior Penetration Tester", issuer: "INE Security", date: "May 2025", image: "/credentials/ejpt.webp", tone: "violet", note: "Credential ID 145498854" },
  { name: "1 Million Prompters", issuer: "Dubai Future Foundation", date: "2025", image: "/credentials/one-million-prompters.webp", tone: "blue", note: "Prompt engineering for AI systems" },
  { name: "Jr Penetration Tester Path", issuer: "TryHackMe", date: "Jul 2024", image: "/credentials/thm-jr-pentester.webp", tone: "indigo", note: "30+ hours of hands-on labs" },
  { name: "National Cybersecurity Competition", issuer: "Cybersecurity Directorate, Iraq", date: "Sep 2025", image: "/credentials/national-ctf-participation.webp", tone: "blue", note: "Certificate of participation" },
  { name: "AI Programming Workshop", issuer: "Riyad Al-Najah Organization", date: "Mar 2025", image: "/credentials/ai-programming-workshop.webp", tone: "violet" },
  { name: "Web Fundamentals Path", issuer: "TryHackMe", date: "Jul 2024", image: "/credentials/thm-web-fundamentals.webp", tone: "indigo" },
  { name: "Pre Security Path", issuer: "TryHackMe", date: "Jun 2024", image: "/credentials/thm-pre-security.webp", tone: "indigo" },
  { name: "Complete Beginner Path", issuer: "TryHackMe", date: "Jun 2024", image: "/credentials/thm-complete-beginner.webp", tone: "indigo" },
  { name: "Introduction to Cyber Security", issuer: "TryHackMe", date: "May 2024", image: "/credentials/thm-intro-cyber.webp", tone: "indigo" },
];

export type Competition = { name: string; kind: "CTF" | "Hackathon" | "Practice"; date: string; org: string; result: string };

export const competitions: Competition[] = [
  { name: "National Cybersecurity Competition", kind: "CTF", date: "2025", org: "Iraq", result: "Finalist" },
  { name: "National Cybersecurity Qualifiers", kind: "CTF", date: "2025", org: "Hack The Box", result: "Qualified" },
  { name: "ReTour Nineveh Hackathon", kind: "Hackathon", date: "2025", org: "Mosul", result: "Built CUNEI" },
  { name: "Hack The Box and TryHackMe", kind: "Practice", date: "Ongoing", org: "Online", result: "Regular CTFs" },
];

export const education = {
  degree: "B.Eng. Cyber Security & Cloud Computing",
  school: "Northern Technical University, Mosul",
  year: "2027",
};

export const skills = [
  "Penetration testing", "Network analysis", "React", "Next.js", "TypeScript", "Node.js", "Convex",
  "Prompt engineering", "Workflow automation", "Product visualization", "Video editing", "Social media growth",
  "Operations management", "Sales", "Photoshop", "Illustrator", "Git",
];

// Ordered along the spectrum: blue (tech) → indigo (both) → violet (creative)
export const sides: Side[] = [
  {
    id: "security",
    name: "Security",
    tone: "blue",
    years: "3+ years",
    line: "I test web apps the way an attacker would, then help close the gaps.",
    points: [
      "Penetration testing and vulnerability assessment",
      "Network analysis",
      "Secure-by-design application architecture",
      "CTF competitor, national finalist 2025",
    ],
    proof: ["eJPT certified", "AEGIS", "Honey Chain"],
  },
  {
    id: "development",
    name: "Development",
    tone: "blue",
    years: "3+ years",
    line: "I build full-stack business systems, from sign-in and roles to orders and reports.",
    points: [
      "React, Next.js, and TypeScript",
      "Node.js and Convex real-time backends",
      "Role-based access and data integrity",
      "AI coding agents in the daily workflow",
    ],
    proof: ["ADAM Store", "WIV", "NTU Exam System"],
  },
  {
    id: "operations",
    name: "Business & Operations",
    tone: "indigo",
    years: "3 years",
    line: "I run the systems, sales, and beauty center operations of a medical group.",
    points: [
      "System management for sales, accounting, and records",
      "Beauty center operations: staff, bookings, stock, orders",
      "Cosmetic products, aesthetic devices, and injectables",
      "Client service and sales",
    ],
    proof: ["CLINICA Medical Group"],
  },
  {
    id: "ai",
    name: "AI & Automation",
    tone: "violet",
    years: "3 years",
    line: "I use AI to make images, video, text, and code, and automate the work nobody should do by hand.",
    points: [
      "Prompting for image, video, text, and code",
      "Automating repeat admin and content work",
      "AI-assisted data import with source checks",
      "AI features inside real products",
    ],
    proof: ["ADAM Store import pipeline", "AEGIS AI analysis", "LingoLink"],
  },
  {
    id: "design",
    name: "Design & Content",
    tone: "violet",
    years: "2–3 years",
    line: "I make products look like they belong in a campaign, and grow accounts without paid ads.",
    points: [
      "Cinematic product visuals and compositing",
      "Reels, stories, and promotional video",
      "Social media ideas, offers, and campaigns",
      "Organic account growth",
    ],
    proof: ["Beauty and medical brands", "CLINICA social media"],
  },
];
