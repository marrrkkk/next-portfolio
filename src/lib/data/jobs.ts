export type Job = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export const jobs: Job[] = [
  {
    company: "openit",
    role: "software development intern",
    period: "feb 2026 – june 2026",
    description:
      "Contributed to production software in an agile/scrum environment, built CI/CD pipelines for automated testing, linting, and deployment, and applied TDD to improve code reliability.",
  },
  {
    company: "nyvora",
    role: "full stack developer",
    period: "july 2025 – nov 2025",
    description:
      "Migrated the frontend from Create React App to Vite, cutting build times by 70%, integrated Django REST APIs, and designed PostgreSQL databases to support application features.",
  },
  {
    company: "freelance",
    role: "web developer",
    period: "sep 2024 – present",
    description:
      "Delivered 5 client projects with React, Next.js, Node.js, and Laravel, owning development from requirements to deployment, including authentication, email workflows, uploads, and third-party API integrations.",
  },
];
