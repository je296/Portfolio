export const profile = {
  name: "Nuttanon Ungkachan",
  role: "Full-Stack Software Engineer",
  location: "Bangkok, Thailand",
  email: "nuttanon.u@proton.me",
  github: "https://github.com/je296",
  introduction:
    "I build and support lending systems at one of Thailand’s leading banks, working mainly with Node.js, GraphQL, and PostgreSQL. I enjoy finding out why something is slow and fixing it.",
  stack: [
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "GraphQL",
    "Angular",
    "Next.js",
    "Java Spring Boot",
    "Python",
    "Azure Data Factory",
    "Azure Blob Storage",
    "MySQL",
    "Convex",
    "MUI",
    "Chakra UI",
    "Tailwind CSS",
    "shadcn/ui",
    "Vercel",
  ],
};

export const projects = [
  {
    slug: "lending-platform",
    name: "Lending Platform",
    category: "Web Application",
    year: "2024 – Present",
    type: "Bank Teller System",
    theme: "daylight",
    tagline: "Modernizing lending workflows for bank tellers.",
    description:
      "A web application that replaces a legacy lending system used by bank tellers. I have worked on it as a full-stack engineer and have supported it in production since go-live.",
    responsibility:
      "I develop frontend pages, backend APIs, internal reports, and scheduled batch jobs, and I investigate and fix production issues.\n\nI cut a loan application report from more than five minutes to under three seconds by analyzing the query bottleneck and adding a targeted database index. I also reduced a slow query in a migration feature covering approximately 10 million records from minutes to under a millisecond by adding an index and refining the GraphQL query.",
    challenge:
      "The system is built on a low-code platform, so the cause of a problem was not always visible in our own code.",
    approach:
      "I drew on my Angular, Next.js, and Node.js experience to understand what the platform was doing underneath. That helped me troubleshoot issues and deliver features more efficiently.",
    stack: ["Node.js", "GraphQL", "PostgreSQL", "MUI"],
  },
  {
    slug: "salarycal",
    name: "Salary Cal",
    category: "Web Application",
    year: "2026",
    type: "Payroll Back-Office System",
    theme: "daylight",
    tagline: "An internal salary calculation tool for a family business.",
    description:
      "Salary Cal helps my family’s window film business calculate employee pay. Built with Next.js and Convex, it uses Better Auth for sign-in and role-based access. Convex’s reactive queries keep the interface up to date as data changes.",
    responsibility:
      "I handled the project end to end: gathering requirements, designing the architecture, building salary calculations and admin pages, configuring access control, exporting monthly data to XLSX, integrating Convex, and deploying the application.",
    challenge:
      "Convex was new to me, and I was the sole engineer responsible for requirements, design, implementation, and deployment.",
    approach:
      "I built the calculation workflow first, then added configurable formulas, administration features, authentication, and access controls for approved users. I used documentation and AI-assisted research to learn the new stack as I worked. I also prototyped a step for closing each month, but left it out after my user, an accountant, told me it added work she did not need.",
    stack: ["Next.js", "shadcn/ui", "Tailwind CSS", "Convex", "Vercel"],
    architecture: {
      kind: "reactive" as const,
      summary: "A Next.js application on Vercel connected to Convex functions and its reactive database.",
      actor: "Approved business users",
      environment: "Vercel",
      application: { name: "Next.js", description: "Salary calculations and administration interface" },
      backendEnvironment: "Convex",
      service: { name: "Convex functions", description: "Queries, mutations, and salary calculation logic" },
      database: { name: "Convex database", description: "Employee records, salary data, and configurable formulas" },
      accessControl: { name: "Access control", description: "Approved users and role-based permissions" },
    },
  },
  {
    slug: "ias",
    name: "Internal Audit System",
    category: "Web Application",
    year: "2023",
    type: "Internal Audit Back-Office System",
    theme: "ias",
    tagline: "Moving internal audits from paper and spreadsheets to a web application.",
    description:
      "The Internal Audit System (IAS) helps teams manage audit workflows through role-based access, structured records, and traceable activity logs. Built with Angular, Spring Boot, and MySQL, it replaces manual paperwork and spreadsheet-based processes.",
    responsibility:
      "I built the preliminary audit, fieldwork, and follow-up modules across the Angular frontend and Spring Boot backend, including role-based behavior. I also built the email notification service that runs after a submission in each module, and resolved issues identified during reviews and testing.",
    challenge:
      "This was my first professional software engineering project. I had to learn Angular 14, Spring Boot, and MySQL while applying classroom knowledge to real business workflows.",
    approach:
      "I worked closely with senior engineers, learned the system through assigned tasks, and used feedback from reviews and testing to improve my implementation.",
    stack: ["Angular 14", "Tailwind CSS", "Java Spring Boot", "MySQL"],
  },
  {
    slug: "rfs",
    name: "Referral System",
    category: "Web Application",
    year: "2024",
    type: "Healthcare Patient Referral System",
    tagline: "A prototype for coordinating patient referrals between hospitals.",
    description:
      "The Referral System (RFS) is a demo project designed to help hospitals exchange referral information and patient histories. It explores a digital alternative to referral letters and manual handoffs. The prototype uses Next.js, Chakra UI, Prisma, Neon (PostgreSQL), and WorkOS authentication with role-based permissions.",
    responsibility:
      "I helped design the user interface and built frontend pages and components as part of a team. Teammates handled the database and backend.",
    challenge:
      "This was my first React application built with Next.js. As a pitching prototype, it also had to demonstrate the referral flow clearly within a limited timeframe.",
    approach:
      "I applied component concepts from my Angular work to React and learned Next.js as I built the interface. This helped me move quickly while adapting to a new stack.",
    stack: ["Next.js", "Chakra UI", "Prisma (SQL ORM)", "Neon (PostgreSQL)", "WorkOS"],
    architecture: {
      summary: "A Next.js application on Vercel using Server Actions, Prisma, Neon PostgreSQL, and WorkOS authentication.",
      actor: "Hospital staff",
      environment: "Vercel",
      application: { name: "Next.js", description: "Referral workflow interface" },
      service: { name: "Server Actions", description: "Server-side referral logic and authorization" },
      dataAccess: { name: "Prisma", description: "SQL ORM used by server-side code" },
      database: { name: "Neon PostgreSQL", description: "Hosted database for referral records" },
      externalDatabase: true,
      flow: { applicationToService: "Calls", serviceToData: "Prisma calls", serverOnlyDataAccess: true },
      authentication: { name: "WorkOS", description: "User authentication" },
    },
  },
];
