export type TechCategory = "frontend" | "backend" | "ai" | "tools";

export type TechItem = {
  name: string;
  href: string;
  /** Key into the icon map in components/home/tech-stack/icons.tsx. */
  icon: string;
  categories: readonly TechCategory[];
};

export const techStack: TechItem[] = [
  { name: "TypeScript", href: "https://www.typescriptlang.org", icon: "ts", categories: ["frontend", "backend"] },
  { name: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", icon: "js", categories: ["frontend", "backend"] },
  { name: "Node.js", href: "https://nodejs.org", icon: "node", categories: ["backend"] },
  { name: "next", href: "https://nextjs.org", icon: "next", categories: ["frontend", "backend"] },
  { name: "react", href: "https://react.dev", icon: "react", categories: ["frontend"] },
  { name: "python", href: "https://www.python.org", icon: "python", categories: ["backend", "ai"] },
  { name: "rust", href: "https://www.rust-lang.org", icon: "rust", categories: ["backend", "tools"] },
  { name: "express", href: "https://expressjs.com", icon: "express", categories: ["backend"] },
  { name: "postgres", href: "https://www.postgresql.org", icon: "postgres", categories: ["backend"] },
  { name: "mongodb", href: "https://www.mongodb.com", icon: "mongodb", categories: ["backend"] },
  { name: "git", href: "https://git-scm.com", icon: "git", categories: ["tools"] },
  { name: "github", href: "https://github.com", icon: "github", categories: ["tools"] },
  { name: "opencode", href: "https://opencode.ai", icon: "opencode", categories: ["ai", "tools"] },
  { name: "codex", href: "https://openai.com/codex", icon: "codex", categories: ["ai", "tools"] },
  { name: "claude code", href: "https://www.anthropic.com/claude-code", icon: "claude", categories: ["ai", "tools"] },
  { name: "docker", href: "https://www.docker.com", icon: "docker", categories: ["backend", "tools"] },
  { name: "arch", href: "https://archlinux.org", icon: "arch", categories: ["tools"] },
];
