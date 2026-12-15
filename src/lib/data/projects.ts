export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href: string;
  github?: string;
  image: string;
  wallpaper: string;
};

export const projects: Project[] = [
  {
    slug: "shrike",
    title: "Shrike",
    subtitle: "Delete dead code your agent left behind.",
    description:
      "An open source cli that finds dead code left behind by prs and ai tools and deletes it only after your checks pass. it writes a receipt of what it removed, so you can see every deletion it made.",
    tags: ["Rust", "TypeScript", "CLI"],
    href: "https://getshrike.dev/",
    github: "https://github.com/getshrike/shrike",
    image: "/projects/shrike-live.webp",
    wallpaper: "/wallpapers/timmo-tahoe-abstract.webp",
  },
  {
    slug: "stacknext",
    title: "StackNext",
    subtitle: "Debug Next.js requests on your machine.",
    description:
      "A local debugging tool for next.js. it collects the traces next.js already emits, plus drizzle and prisma queries and server errors, and shows them in a dashboard with a cli and mcp server.",
    tags: ["Next.js", "OpenTelemetry", "TypeScript"],
    href: "https://stacknext.space/",
    github: "https://github.com/marrrkkk/stacknext",
    image: "/projects/stacknext-live.webp",
    wallpaper: "/wallpapers/stick-it-up-tahoe-abstract.webp",
  },
  {
    slug: "requo",
    title: "Requo",
    subtitle: "Manage every inquiry. Send every quote.",
    description:
      "Software for service businesses to manage inquiries and send quotes. you keep a pricing library, send quotes from it, and follow up with customers until the job is won or lost.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    href: "https://requo.app/",
    github: "https://github.com/marrrkkk/requo",
    image: "/projects/requo-light.webp",
    wallpaper: "/wallpapers/minifolio-tahoe-abstract.webp",
  },
  {
    slug: "philfacilities",
    title: "PhilFacilities",
    subtitle: "Source-linked Philippine facilities data.",
    description:
      "An open list of schools and health facilities in the philippines. every record keeps its source, the period it covers, and any caveats. there's a directory, a map, and a public api.",
    tags: ["Next.js", "TypeScript", "Python"],
    href: "https://philapi.org/facilities",
    github: "https://github.com/marrrkkk/philfacilities",
    image: "/projects/philfacilities-live.webp",
    wallpaper: "/wallpapers/ui-components-tahoe-abstract.webp",
  },
];
